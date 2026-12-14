import {Router} from 'express';
import rateLimit from '../../../middleware/rateLimit.ts';
import verifyPassenger from '../../../middleware/verifyPassenger.ts';
import paymentController from './payment.controller.ts';
export const paymentRouter = Router();
// The three SSLCommerz routes need no sign-in, so they are limited by IP address. The limit is high
// so that real payment notices are not turned away.
const limitCallbacks = rateLimit(100);
paymentRouter.post('/init', verifyPassenger, rateLimit(20), paymentController.initPayment);

// SSLCommerz posts the customer's browser back to these two.
paymentRouter.post('/success', limitCallbacks, paymentController.paymentSuccess);
paymentRouter.post('/failed', limitCallbacks, paymentController.paymentFailed);

// SSLCommerz's own server posts here (server to server, no customer session).
paymentRouter.post('/ipn', limitCallbacks, paymentController.paymentIpn);
