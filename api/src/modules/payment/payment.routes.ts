import {Router} from 'express';
import verifyPassenger from '../../../middleware/verifyPassenger.ts';
import paymentController from './payment.controller.ts';
export const paymentRouter = Router();
paymentRouter.get('/', paymentController.paymentController);
paymentRouter.post('/init', verifyPassenger, paymentController.initPayment);

// SSLCommerz posts the customer's browser back to these two.
paymentRouter.post('/success', paymentController.paymentSuccess);
paymentRouter.post('/failed', paymentController.paymentFailed);

// SSLCommerz's own server posts here (server to server, no customer session).
paymentRouter.post('/ipn', paymentController.paymentIpn);
