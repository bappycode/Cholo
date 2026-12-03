import type {Request, Response} from 'express';
import paymentService from './payment.service.ts';
import type { Payment } from './payment.model.ts';
const paymentController = async (req: Request, res: Response) => {
    const payments = await paymentService.loadAllPayment();
    res.send({ payments });

}

export default {
    paymentController
}