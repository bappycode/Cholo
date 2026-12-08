import 'dotenv/config';
// @ts-expect-error sslcommerz-lts does not provide TypeScript declarations.
import SSLCommerzPayment from 'sslcommerz-lts';
import type { Booking } from "../bookings/booking.model.ts";
import type { SessionUser } from "../../../middleware/getSession.ts";
import paymentCollection from "./payment.model.ts";
import type { Payment } from "./payment.model.ts";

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
        ipn_url: 'http://localhost:3030/ipn', // not built yet: confirming needs IPN validation before live payments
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

    const sslcz = new SSLCommerzPayment(
        process.env.SSLCOMMERZ_STORE_ID,
        process.env.SSLCOMMERZ_STORE_PASSWORD,
        process.env.SSLCOMMERZ_IS_LIVE === 'true'
    );
    const apiResponse = await sslcz.init(data);
    return typeof apiResponse?.GatewayPageURL === 'string' ? apiResponse.GatewayPageURL : null;
}

export default {
    loadAllPayment,
    createPaymentSession,
}
