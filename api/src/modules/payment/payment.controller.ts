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

// SSLCommerz sends the customer's browser here after a successful payment, with
// tran_id (our booking id) and val_id. Anyone can post here, so we never trust the form:
// we ask SSLCommerz first (decision 0021).
const paymentSuccess = async (req: Request, res: Response) => {
    const bookingId = String(req.body?.tran_id ?? '');
    const valId = String(req.body?.val_id ?? '');

    const result = await paymentService.confirmPaidBooking(bookingId, valId).catch((error) => {
        console.error('Payment success check failed', error);
        return 'notConfirmed' as const;
    });

    // Send the customer's browser to the right page of the web app.
    if (result === 'confirmed') {
        res.redirect(303, clientPage('/bookings/success', bookingId));
        return;
    }
    res.redirect(303, clientPage('/bookings/fail', bookingId, result));
}

// IPN (Instant Payment Notification): SSLCommerz's own server posts here after a payment,
// even if the customer closed the browser before coming back. Same fields as /success
// (tran_id, val_id, status), and the same rule: never trust it, ask SSLCommerz first (decision 0022).
// No browser here, so we answer with a short JSON instead of a redirect.
const paymentIpn = async (req: Request, res: Response) => {
    const bookingId = String(req.body?.tran_id ?? '');
    const valId = String(req.body?.val_id ?? '');

    // Failed or cancelled payments come here too. Nothing to confirm; /failed handles the browser.
    if (req.body?.status !== 'VALID') {
        res.send({ received: true });
        return;
    }

    try {
        const result = await paymentService.confirmPaidBooking(bookingId, valId);
        res.send({ received: true, result });
    } catch (error) {
        // 500 tells SSLCommerz something went wrong on our side, so it may send the IPN again.
        console.error('IPN check failed', error);
        res.status(500).send({ received: false });
    }
}

// SSLCommerz sends the customer's browser here after a failed or cancelled payment.
// Anyone can post here, so we ask SSLCommerz first. If the payment really failed, the seats are
// released right away (decision 0020); if not, the hold simply runs out after 5 minutes (decision 0023).
const paymentFailed = async (req: Request, res: Response) => {
    const bookingId = String(req.body?.tran_id ?? '');

    const failed = await paymentService.hasPaymentFailed(bookingId).catch(() => false);
    if (failed) {
        await bookingsService.releaseBooking(bookingId);
    }
    res.redirect(303, clientPage('/bookings/fail', bookingId, 'failed'));
}

export default {
    paymentController,
    initPayment,
    paymentSuccess,
    paymentIpn,
    paymentFailed,
}
