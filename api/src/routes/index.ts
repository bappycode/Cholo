import Router from 'express';
import availabilityRouter from '../modules/availablity/availablity.route.ts';
import bookingsRouter from '../modules/bookings/booking.route.ts';
import dashboardRouter from '../modules/dashboard/dashboard.routes.ts';
import busRouter from '../modules/bus/bus.routes.ts';
import operatorBusesRouter from '../modules/operator-buses/operator-bus.routes.ts';
import { paymentRouter } from '../modules/payment/payment.routes.ts';
import tripsRouter from '../modules/trips/trip.routes.ts';
import usersRouter from '../modules/users/user.routes.ts';
import { chatRouter } from '../modules/chats/chat.routes.ts';
const router = Router();

router.use('/bookings', bookingsRouter);
router.use('/availability', availabilityRouter);
router.use('/dashboard', dashboardRouter);
router.use('/buses', busRouter);
router.use('/operator-buses', operatorBusesRouter);
router.use('/payments', paymentRouter);
router.use('/trips', tripsRouter);
router.use('/users', usersRouter);
router.use('/chats', chatRouter);

export default router;
