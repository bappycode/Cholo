import { db } from "../../config/db.ts";
export type BookingStatus = "Initiated" | "Awaiting Payment" | "Confirmed" | "Closed";

export interface BookingSeat {
  seatId: string;
  label: string;
  seatTypeKey: string;      // "ac" | "non-ac" in the demo data
  farePaisa: number;        // integer paisa
}

export interface CommissionSnapshot {
  rate: number;             // demo 0.1 (real rate is open, RQ-03)
  basePaisa: number;
  amountPaisa: number;
  snapshotAt: string;       // ISO 8601 UTC
}

export interface Booking {
  _id?: string;             // MongoDB adds it; use ObjectId if you read it raw
  customerId: string;
  tripId: string;
  operatorId: string;
  seats: BookingSeat[];
  status: BookingStatus;
  fareTotalPaisa: number;
  creditAppliedPaisa: number;
  totalChargedPaisa: number;
  paymentId: string | null;
  idempotencyKey: string;
  holdExpiresAt: string | null;
  confirmedAt: string | null;
  commission: CommissionSnapshot | null;
  createdAt: string;
  updatedAt: string;
}

export const bookingsCollection= db.collection<Booking>("bookings");