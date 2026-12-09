import 'dotenv/config';
// @ts-expect-error sslcommerz-lts does not provide TypeScript declarations.
import SSLCommerzPayment from 'sslcommerz-lts';
import type { Booking } from "../bookings/booking.model.ts";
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

// Asks SSLCommerz whether a payment is real. Returns true only when SSLCommerz says VALID
// and the payment is for this booking, for the full amount, in BDT (decision 0021).
const isPaymentValid = (booking: Booking, valId: string): Promise<boolean> => {
    const data = {
        val_id: encodeURIComponent(valId), // that you got from the SSLCommerz response (encoded: the library puts it straight into the URL)
    };
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    return sslcz.validate(data).then(async (data: any) => {
        // Process the response that we got from SSLCommerz
        // https://developer.sslcommerz.com/doc/v4/#order-validation-api
        // VALIDATED = already checked once before (the IPN and the browser both ask). Still a real payment.
        const valid =
            (data?.status === 'VALID' || data?.status === 'VALIDATED') &&               // SSLCommerz says it is paid
            data.tran_id === booking._id!.toString() &&                                 // for this booking
            Math.round(Number(data.currency_amount) * 100) === booking.totalChargedPaisa && // the full amount (BDT -> paisa)
            data.currency_type === 'BDT';                                               // in taka

        // Keep what SSLCommerz said, so every payment can be checked later.
        await paymentCollection.insertOne({
            bookingId: booking._id!.toString(),
            valId,
            status: String(data?.status ?? 'NO_RESPONSE'),
            valid,
            sslcommerzResponse: data,
            createdAt: new Date(),
        });

        return valid;
    });
}

// What happened to a payment that SSLCommerz reported as successful.
type PaymentResult = 'confirmed' | 'expired' | 'notConfirmed';

// Used by both ways SSLCommerz tells us about a payment:
// the customer's browser (POST /payments/success) and the IPN (POST /payments/ipn).
const confirmPaidBooking = async (bookingId: string, valId: string): Promise<PaymentResult> => {
    // 1. Find the booking. Already confirmed (by the other one of the two)? Nothing to do.
    const booking = await bookingsService.findBookingById(bookingId);
    if (!booking) return 'notConfirmed';
    if (booking.status === 'Confirmed') return 'confirmed';

    // 2. Ask SSLCommerz if the payment is real.
    const valid = await isPaymentValid(booking, valId);
    if (!valid) return 'notConfirmed';

    // 3. Confirm the booking and keep its seats.
    const result = await bookingsService.confirmBooking(bookingId);
    if ('booking' in result) return 'confirmed';
    return result.error === 'holdEnded' ? 'expired' : 'notConfirmed';
}

export default {
    loadAllPayment,
    createPaymentSession,
    isPaymentValid,
    confirmPaidBooking,
}
