import 'dotenv/config';
// @ts-expect-error sslcommerz-lts does not provide TypeScript declarations.
import SSLCommerzPayment from 'sslcommerz-lts';
import { bookingsCollection, type Booking } from "../bookings/booking.model.ts";
import { bookingsService } from "../bookings/booking.service.ts";
import type { SessionUser } from "../../../middleware/getSession.ts";
import paymentCollection from "./payment.model.ts";
import type { Payment } from "./payment.model.ts";

// SSLCommerz store details from .env
const store_id = process.env.SSLCOMMERZ_STORE_ID;
const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
const is_live = process.env.SSLCOMMERZ_IS_LIVE === 'true'; // false = sandbox

const loadAllPayment = async (): Promise<Payment[]> => {
    const cursor = await  paymentCollection.find();
    return cursor.toArray();
}

// Where SSLCommerz sends the customer's browser back to: this API's payment routes.
const paymentUrl = (path: string) => `${process.env.SERVER_HOST_URL}/api/v1/payments${path}`;

// Starts an SSLCommerz session for a held booking and returns the page to send the customer to,
// or null when SSLCommerz gives no page. The booking id is the transaction id, so the
// success and failed routes know which booking was paid.
const createPaymentSession = async (booking: Booking, customer: SessionUser): Promise<string | null> => {
    const data = {
        total_amount: booking.totalChargedPaisa / 100, // money is stored as paisa; SSLCommerz takes BDT
        currency: 'BDT',
        tran_id: booking._id!.toString(),
        success_url: paymentUrl('/success'),
        fail_url: paymentUrl('/failed'),
        cancel_url: paymentUrl('/failed'), // a cancelled payment releases the seats like a failed one (decision 0020)
        ipn_url: paymentUrl('/ipn'), // SSLCommerz's server calls this directly; it must be a public URL to arrive
        shipping_method: 'NO',
        product_name: `Bus ticket ${booking.trip.from} to ${booking.trip.to}`,
        product_category: 'Travel',
        product_profile: 'non-physical-goods',
        cus_name: customer.name || 'Cholo customer',
        cus_email: customer.email || 'customer@example.com',
        // Cholo does not collect address or phone yet; SSLCommerz requires these fields.
        cus_add1: 'Dhaka',
        cus_city: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
    };

    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const apiResponse = await sslcz.init(data);
    return typeof apiResponse?.GatewayPageURL === 'string' ? apiResponse.GatewayPageURL : null;
}

// Asks SSLCommerz whether a payment is real (Order Validation API).
// Returns SSLCommerz's answer when the payment is VALID for this booking, for the full
// amount, in BDT. Returns null for anything else (decision 0021).
const validatePayment = (booking: Booking, valId: string): Promise<any | null> => {
    const data = {
        val_id: encodeURIComponent(valId), // that you got from the SSLCommerz response (encoded: the library puts it straight into the URL)
    };
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    return sslcz.validate(data).then(async (data: any) => {
        // Process the response that we got from SSLCommerz
        // https://developer.sslcommerz.com/doc/v4/#order-validation-api
        // VALIDATED = already checked once before (the IPN and the browser both ask). Still a real payment.
        const paid = data?.status === 'VALID' || data?.status === 'VALIDATED';    // SSLCommerz says it is paid
        const valid =
            paid &&
            data.tran_id === booking._id!.toString() &&                                 // for this booking
            Math.round(Number(data.currency_amount) * 100) === booking.totalChargedPaisa && // the full amount (BDT -> paisa)
            data.currency_type === 'BDT';                                               // in taka

        // risk_level 1 (SSLCommerz thinks it may be fraud) is confirmed like any other payment (decision 0023).

        // Paid, but not what this booking costs: never confirm, and leave a trace (decision 0023).
        if (paid && !valid) {
            console.error('SSLCommerz payment does not match the booking', {
                bookingId: booking._id!.toString(), tran_id: data.tran_id,
                amount: data.currency_amount, currency: data.currency_type,
            });
        }

        // Keep what SSLCommerz said, so every payment can be checked later.
        await paymentCollection.insertOne({
            bookingId: booking._id!.toString(),
            valId,
            status: String(data?.status ?? 'NO_RESPONSE'),
            valid,
            sslcommerzResponse: data,
            createdAt: new Date(),
        });

        return valid ? data : null;
    });
}

// Gives the money back to a customer who paid after their seat hold ended (decision 0023).
// Runs only once per booking, even when the IPN and the browser both arrive.
const refundPayment = async (booking: Booking, payment: any) => {
    const amountPaisa = booking.totalChargedPaisa;

    // 1. Mark the booking as "refund starting". Only one call can do this: the filter needs no refund yet.
    const claimed = await bookingsCollection.updateOne(
        { _id: booking._id, refund: null },
        { $set: { refund: { status: 'starting', amountPaisa, refundRefId: null, sslcommerzResponse: null, requestedAt: new Date().toISOString() } } }
    );
    if (claimed.modifiedCount === 0) return; // the other notice already started this refund

    // 2. Ask SSLCommerz to refund the full amount (Refund API, like their docs example).
    const data = {
        refund_amount: (amountPaisa / 100).toFixed(2),                        // paisa -> BDT, e.g. "1400.00"
        refund_remarks: encodeURIComponent('Seat hold expired before payment'),
        bank_tran_id: encodeURIComponent(String(payment.bank_tran_id ?? '')), // SSLCommerz's id for the payment
        refe_id: booking._id!.toString(),                                     // our reference: the booking id
    };
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const result: any = await sslcz.initiateRefund(data).catch(() => null);

    // 3. Save what SSLCommerz said. "success" or "processing" = the refund started.
    //    Anything else: you must refund it by hand from the SSLCommerz merchant panel.
    const started = result?.status === 'success' || result?.status === 'processing';
    await bookingsCollection.updateOne(
        { _id: booking._id },
        { $set: {
            'refund.status': started ? 'requested' : 'failed',
            'refund.refundRefId': result?.refund_ref_id ?? null,
            'refund.sslcommerzResponse': result,
        } }
    );
    if (!started) {
        console.error('SSLCommerz refund did not start: refund it by hand', {
            bookingId: booking._id!.toString(), bank_tran_id: payment.bank_tran_id, answer: result,
        });
    }
}

// What happened to a payment that SSLCommerz reported as successful.
type PaymentResult = 'confirmed' | 'refunded' | 'notConfirmed';

// Used by both ways SSLCommerz tells us about a payment:
// the customer's browser (POST /payments/success) and the IPN (POST /payments/ipn).
const confirmPaidBooking = async (bookingId: string, valId: string): Promise<PaymentResult> => {
    // 1. Find the booking. Already confirmed (by the other one of the two)? Nothing to do.
    const booking = await bookingsService.findBookingById(bookingId);
    if (!booking) return 'notConfirmed';
    if (booking.status === 'Confirmed') return 'confirmed';

    // 2. Ask SSLCommerz if the payment is real.
    const payment = await validatePayment(booking, valId);
    if (!payment) return 'notConfirmed';

    // 3. Confirm the booking and keep its seats.
    const result = await bookingsService.confirmBooking(bookingId);
    if ('booking' in result) return 'confirmed';

    // 4. Paid, but too late: the seat hold had ended and the seats were let go.
    //    We cannot keep money for seats we do not give, so it goes back (decision 0023).
    await refundPayment(booking, payment);
    return 'refunded';
}

// /payments/failed: did this booking's payment really fail? Asks SSLCommerz (Transaction Query by tran_id),
// because anyone can post to /failed. True only when SSLCommerz knows this payment and every try failed
// or was cancelled; then the seats can be freed right away (decision 0023).
const hasPaymentFailed = (bookingId: string): Promise<boolean> => {
    const data = {
        tran_id: encodeURIComponent(bookingId),
    };
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    return sslcz.transactionQueryByTransactionId(data).then((data: any) => {
        const tries: any[] = Array.isArray(data?.element) ? data.element : [];
        const notPaid = ['FAILED', 'CANCELLED', 'UNATTEMPTED', 'EXPIRED'];
        return tries.length > 0 && tries.every((attempt) => notPaid.includes(attempt.status));
    });
}

export default {
    loadAllPayment,
    createPaymentSession,
    validatePayment,
    confirmPaidBooking,
    hasPaymentFailed,
}
