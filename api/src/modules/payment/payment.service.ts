import paymentCollection from "./payment.model.ts";
import type { Payment } from "./payment.model.ts";

const loadAllPayment = async (): Promise<Payment[]> => {
    const cursor = await  paymentCollection.find();
    return cursor.toArray();
}

export default {
    loadAllPayment
}