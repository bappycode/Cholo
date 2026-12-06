import { randomUUID } from "node:crypto";
import { MongoServerError, ObjectId } from "mongodb";
import { buildSeatRows } from "../operator-buses/bus-template.ts";
import { hasDeparted } from "../trips/trip-date.ts";
import { findTripBus, makeTripId } from "../trips/trip.service.ts";
import { bookingsCollection, type Booking } from "./booking.model.ts";
import { ensureSeatClaimIndex, seatClaimsCollection } from "./seat-claim.model.ts";

export const MAX_SEATS_PER_BOOKING = 6;
const HOLD_MINUTES = 5; // seats are held this long while the passenger pays (decision 0019)
const DUPLICATE_KEY_ERROR = 11000;

export interface NewBooking {
  busId: string;
  routeIndex: number;
  date: string;
  seats: string[];
}

type CreateResult =
  | { booking: ReturnType<typeof toBookingResponse> }
  | { error: "tripNotFound" | "departed" | "invalidSeats" | "seatTaken" };

const toBookingResponse = (booking: Booking) => ({
  id: booking._id!.toString(),
  status: booking.status,
  trip: booking.trip,
  seats: booking.seats.map(({ label, farePaisa }) => ({ label, farePaisa })),
  fareTotalPaisa: booking.fareTotalPaisa,
  holdExpiresAt: booking.holdExpiresAt,
});

// Frees seats whose hold ran out, and closes the bookings they belonged to.
const releaseExpiredHolds = async (tripId: string, seatLabels: string[]) => {
  const expired = await seatClaimsCollection
    .find({ tripId, seatLabel: { $in: seatLabels }, expiresAt: { $ne: null, $lte: new Date() } })
    .toArray();
  if (expired.length === 0) return;

  await seatClaimsCollection.deleteMany({ _id: { $in: expired.map((claim) => claim._id!) } });
  await bookingsCollection.updateMany(
    { _id: { $in: expired.map((claim) => claim.bookingId) }, status: "Awaiting Payment" },
    { $set: { status: "Closed", updatedAt: new Date().toISOString() } }
  );
};

const createBooking = async (passengerId: string, input: NewBooking): Promise<CreateResult> => {
  const bus = await findTripBus(input.busId, input.routeIndex);
  if (!bus) return { error: "tripNotFound" };

  const route = bus.routes[input.routeIndex];
  if (hasDeparted(input.date, route.departureTime)) return { error: "departed" };

  const busSeats = new Set(buildSeatRows(bus.layout).flat());
  const hasValidSeats =
    input.seats.length > 0 &&
    input.seats.length <= MAX_SEATS_PER_BOOKING &&
    new Set(input.seats).size === input.seats.length &&
    input.seats.every((label) => busSeats.has(label));
  if (!hasValidSeats) return { error: "invalidSeats" };

  const tripId = makeTripId(input.busId, input.routeIndex, input.date);
  await ensureSeatClaimIndex();
  await releaseExpiredHolds(tripId, input.seats);

  const now = new Date();
  const holdExpiresAt = new Date(now.getTime() + HOLD_MINUTES * 60 * 1000);
  const fareTotalPaisa = route.farePaisa * input.seats.length;

  const booking: Booking = {
    customerId: passengerId,
    tripId,
    trip: {
      busId: input.busId,
      routeIndex: input.routeIndex,
      date: input.date,
      busName: bus.name,
      from: route.from,
      to: route.to,
      departureTime: route.departureTime,
    },
    operatorId: bus.operatorId,
    seats: input.seats.map((label) => ({
      seatId: label,
      label,
      seatTypeKey: bus.seatType === "AC" ? "ac" : "non-ac",
      farePaisa: route.farePaisa,
    })),
    status: "Awaiting Payment",
    fareTotalPaisa,
    creditAppliedPaisa: 0,
    totalChargedPaisa: fareTotalPaisa,
    paymentId: null,
    idempotencyKey: randomUUID(),
    holdExpiresAt: holdExpiresAt.toISOString(),
    confirmedAt: null,
    commission: null,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  const { insertedId } = await bookingsCollection.insertOne(booking);
  booking._id = insertedId;

  try {
    await seatClaimsCollection.insertMany(
      input.seats.map((seatLabel) => ({
        tripId,
        seatLabel,
        bookingId: insertedId,
        expiresAt: holdExpiresAt,
        createdAt: now,
      }))
    );
  } catch (error) {
    // Someone else holds one of these seats: undo this booking completely.
    await seatClaimsCollection.deleteMany({ bookingId: insertedId });
    await bookingsCollection.updateOne({ _id: insertedId }, { $set: { status: "Closed" } });

    if (error instanceof MongoServerError && error.code === DUPLICATE_KEY_ERROR) {
      return { error: "seatTaken" };
    }
    throw error;
  }

  return { booking: toBookingResponse(booking) };
};

// A passenger can read their own bookings only.
const getPassengerBooking = async (passengerId: string, bookingId: string) => {
  if (!ObjectId.isValid(bookingId)) return null;

  const booking = await bookingsCollection.findOne({
    _id: new ObjectId(bookingId),
    customerId: passengerId,
  });
  return booking ? toBookingResponse(booking) : null;
};

const getAllBookings = async () => bookingsCollection.find().toArray();

export const bookingsService = {
  getAllBookings,
  createBooking,
  getPassengerBooking,
};
