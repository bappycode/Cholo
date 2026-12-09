import { ObjectId } from "mongodb";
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

// What was booked, kept with the booking so it still reads right if the bus changes.
export interface TripSnapshot {
  busId: string;
  routeIndex: number;
  date: string;             // "YYYY-MM-DD", Bangladesh time
  busName: string;
  from: string;
  to: string;
  departureTime: string;    // "HH:mm", Bangladesh time
}

// Money given back to a customer who paid after their seat hold ended (decision 0023).
export interface BookingRefund {
  status: "starting" | "requested" | "failed"; // failed = SSLCommerz refused: refund it by hand
  amountPaisa: number;
  refundRefId: string | null; // SSLCommerz's id for the refund, to follow it up
  sslcommerzResponse: unknown;
  requestedAt: string;        // ISO 8601 UTC
}
export interface Booking {
  _id?: ObjectId;
  customerId: string;
  tripId: string;           // "<busId>:<routeIndex>:<date>"
  trip: TripSnapshot;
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
  refund?: BookingRefund | null; // set only when a late payment is given back
  createdAt: string;
  updatedAt: string;
}

export const bookingsCollection= db.collection<Booking>("bookings");