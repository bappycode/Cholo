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
  createdAt: string;
  updatedAt: string;
}

export const bookingsCollection= db.collection<Booking>("bookings");