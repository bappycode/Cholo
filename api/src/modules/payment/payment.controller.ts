import type {Request, Response} from 'express';
import 'dotenv/config';
import { bookingsService } from '../bookings/booking.service.ts';
import paymentService from './payment.service.ts';

const paymentController = async (req: Request, res: Response) => {
    const payments = await paymentService.loadAllPayment();
    res.send({ payments });

}

// The web app's result pages, with the booking they are about.
const clientPage = (path: string, bookingId: string, reason?: string) => {
    const query = new URLSearchParams({ bookingId });
    if (reason) query.set('reason', reason);
    return `${process.env.CLIENT_HOST_URL}${path}?${query}`;
};

// Pay: the web app sends { bookingId } once the seats are held. Answers { success, url }.
const initPayment = async (req: Request, res: Response) => {
    const { bookingId } = req.body ?? {};
    if (typeof bookingId !== 'string') {
        res.status(400).send({ success: false, error: 'Booking is missing.' });
        return;
    }

    const booking = await bookingsService.findBookingToPay(res.locals.passengerId, bookingId);
    if (!booking) {
        res.status(409).send({ success: false, error: 'This booking is not held for payment. Click Pay again.' });
        return;
    }

    const url = await paymentService.createPaymentSession(booking, res.locals.user).catch((error) => {
        console.error('SSLCommerz init failed', error);
        return null;
    });
    if (!url) {
        res.status(502).send({ success: false, error: 'Payment could not be started. Please try again.' });
        return;
    }

    res.send({ success: true, url });
}

// SSLCommerz sends the customer's browser here after a successful payment, with tran_id = booking id.
// Sandbox only: the payment is not validated with SSLCommerz yet (decision 0020).
const paymentSuccess = async (req: Request, res: Response) => {
    const bookingId = String(req.body?.tran_id ?? '');
    const result = await bookingsService.confirmBooking(bookingId);

    if ('booking' in result) {
        res.redirect(303, clientPage('/bookings/success', bookingId));
        return;
    }
    const reason = result.error === 'holdEnded' ? 'expired' : 'notConfirmed';
    res.redirect(303, clientPage('/bookings/fail', bookingId, reason));
}

// SSLCommerz sends the customer's browser here after a failed or cancelled payment.
// The seats are released right away (decision 0020).
const paymentFailed = async (req: Request, res: Response) => {
    const bookingId = String(req.body?.tran_id ?? '');
    await bookingsService.releaseBooking(bookingId);
    res.redirect(303, clientPage('/bookings/fail', bookingId, 'failed'));
}

export default {
    paymentController,
    initPayment,
    paymentSuccess,
    paymentFailed,
}
