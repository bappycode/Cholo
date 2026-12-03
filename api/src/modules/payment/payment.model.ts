import { db } from "../../config/db.ts";
export interface Payment {
  _id?: string;

  bookingId: string;

  provider: "SSLCOMMERZ";

  providerTransactionId: string;

  status: "pending" | "success" | "failed" | "cancelled" | "refunded";

  amount: number;
  currency: "BDT";

  receivedAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const paymentCollection = db.collection<Payment>('payments'); // Name of the collection in MongoDB

export default paymentCollection;