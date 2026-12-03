import Router from 'express';
import availabilityRouter from '../modules/availablity/availablity.route.ts';
import bookingsRouter from '../modules/bookings/booking.route.ts';
import busRouter from '../modules/bus/bus.routes.ts';
import { paymentRouter } from '../modules/payment/payment.routes.ts';
const router = Router();

router.use('/bookings', bookingsRouter);
router.use('/availability', availabilityRouter);
router.use('/buses', busRouter);
router.use('/payments/ipn', paymentRouter);

export default router;