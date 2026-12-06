import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

// One document per seat that is held or sold on a trip. The unique index on
// (tripId, seatLabel) is what stops two passengers getting the same seat.
export interface SeatClaim {
  _id?: ObjectId;
  tripId: string; // "<busId>:<routeIndex>:<date>"
  seatLabel: string;
  bookingId: ObjectId;
  expiresAt: Date | null; // null once the booking is confirmed
  createdAt: Date;
}

export const seatClaimsCollection = db.collection<SeatClaim>("seatClaims");

let indexReady: Promise<string> | undefined;

export const ensureSeatClaimIndex = () => {
  indexReady ??= seatClaimsCollection.createIndex({ tripId: 1, seatLabel: 1 }, { unique: true });
  return indexReady;
};

// A claim counts while it is confirmed or its hold has not run out.
export const activeClaimFilter = (tripId: string) => ({
  tripId,
  $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }],
});
