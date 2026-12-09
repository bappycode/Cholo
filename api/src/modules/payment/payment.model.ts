import type { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

// One record each time we ask SSLCommerz to validate a payment.
export interface Payment {
  _id?: ObjectId;
  bookingId: string;        // also the tran_id we sent to SSLCommerz
  valId: string;            // the id SSLCommerz gave this payment
  status: string;           // what SSLCommerz said: VALID, INVALID_TRANSACTION, ...
  valid: boolean;           // true when we accepted the payment
  sslcommerzResponse: unknown; // the full answer, kept for checking later
  createdAt: Date;
}

const paymentCollection = db.collection<Payment>('payments'); // Name of the collection in MongoDB

export default paymentCollection;
