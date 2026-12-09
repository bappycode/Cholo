import { randomUUID } from "node:crypto";
import { MongoServerError, ObjectId } from "mongodb";
import { buildSeatRows } from "../operator-buses/bus-template.ts";
import { hasDeparted } from "../trips/trip-date.ts";
import { findTripBus, makeTripId } from "../trips/trip.service.ts";
import { client } from "../../config/db.ts";
import { bookingsCollection, type Booking } from "./booking.model.ts";
import { activeClaimFilter, ensureSeatClaimIndex, seatClaimsCollection } from "./seat-claim.model.ts";

export const MAX_SEATS_PER_BOOKING = 6;
const HOLD_MINUTES = 5; // seats are held this long after the passenger clicks Pay (decision 0020)
const DUPLICATE_KEY_ERROR = 11000;

export interface NewBooking {
  busId: string;
  routeIndex: number;
  date: string;
  seats: string[];
}

type BookingResponse = ReturnType<typeof toBookingResponse>;

type CreateResult =
  | { booking: BookingResponse }
  | { error: "tripNotFound" | "departed" | "invalidSeats" | "seatTaken" };

type HoldResult =
  | { booking: BookingResponse }
  | { error: "notFound" | "notPayable" | "departed" | "seatTaken" };

type ConfirmResult =
  | { booking: BookingResponse }
  | { error: "notFound" | "notPayable" | "holdEnded" };

type ReleaseResult =
  | { booking: BookingResponse }
  | { error: "notFound" | "alreadyConfirmed" };

const toBookingResponse = (booking: Booking) => ({
  id: booking._id!.toString(),
  status: booking.status,
  trip: booking.trip,
  seats: booking.seats.map(({ label, farePaisa }) => ({ label, farePaisa })),
  fareTotalPaisa: booking.fareTotalPaisa,
  holdExpiresAt: booking.holdExpiresAt,
});

const nowIso = () => new Date().toISOString();

const holdHasEnded = (booking: Booking) =>
  booking.holdExpiresAt !== null && new Date(booking.holdExpiresAt) <= new Date();

// Frees seats whose hold ran out, and closes the bookings they belonged to.
const releaseExpiredHolds = async (tripId: string, seatLabels: string[]) => {
  const expired = await seatClaimsCollection
    .find({ tripId, seatLabel: { $in: seatLabels }, expiresAt: { $ne: null, $lte: new Date() } })
    .toArray();
  if (expired.length === 0) return;

  await seatClaimsCollection.deleteMany({ _id: { $in: expired.map((claim) => claim._id!) } });
  await bookingsCollection.updateMany(
    { _id: { $in: expired.map((claim) => claim.bookingId) }, status: "Awaiting Payment" },
    { $set: { status: "Closed", updatedAt: nowIso() } }
  );
};

// Gives back a booking's seats and closes it. Never touches a confirmed booking.
const closeBooking = async (bookingId: ObjectId) => {
  await seatClaimsCollection.deleteMany({ bookingId, expiresAt: { $ne: null } });
  return bookingsCollection.findOneAndUpdate(
    { _id: bookingId, status: { $in: ["Initiated", "Awaiting Payment"] } },
    { $set: { status: "Closed", holdExpiresAt: null, updatedAt: nowIso() } },
    { returnDocument: "after" }
  );
};

// The passenger's own booking, or null. Ids that are not valid ObjectIds are simply not found.
const findOwnBooking = (passengerId: string, bookingId: string) => {
  if (!ObjectId.isValid(bookingId)) return null;
  return bookingsCollection.findOne({ _id: new ObjectId(bookingId), customerId: passengerId });
};

// Book: saves the booking as Initiated. No seat is held until the passenger clicks Pay.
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

  // Courtesy check only: the seat is really claimed when the passenger clicks Pay.
  const tripId = makeTripId(input.busId, input.routeIndex, input.date);
  const alreadyTaken = await seatClaimsCollection.countDocuments({
    ...activeClaimFilter(tripId),
    seatLabel: { $in: input.seats },
  });
  if (alreadyTaken > 0) return { error: "seatTaken" };

  const now = nowIso();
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
    status: "Initiated",
    fareTotalPaisa,
    creditAppliedPaisa: 0,
    totalChargedPaisa: fareTotalPaisa,
    paymentId: null,
    idempotencyKey: randomUUID(),
    holdExpiresAt: null,
    confirmedAt: null,
    commission: null,
    createdAt: now,
    updatedAt: now,
  };
  const { insertedId } = await bookingsCollection.insertOne(booking);
  booking._id = insertedId;

  return { booking: toBookingResponse(booking) };
};

// Pay: holds the booking's seats for HOLD_MINUTES and moves it to Awaiting Payment.
// Clicking Pay again while the hold is still running keeps the same hold.
const holdBooking = async (passengerId: string, bookingId: string): Promise<HoldResult> => {
  const booking = await findOwnBooking(passengerId, bookingId);
  if (!booking) return { error: "notFound" };

  if (booking.status === "Awaiting Payment" && !holdHasEnded(booking)) {
    return { booking: toBookingResponse(booking) };
  }
  if (booking.status !== "Initiated") return { error: "notPayable" };
  if (hasDeparted(booking.trip.date, booking.trip.departureTime)) return { error: "departed" };

  const holdExpiresAt = new Date(Date.now() + HOLD_MINUTES * 60 * 1000);

  // Only one Pay click can move the booking out of Initiated.
  const held = await bookingsCollection.findOneAndUpdate(
    { _id: booking._id, status: "Initiated" },
    { $set: { status: "Awaiting Payment", holdExpiresAt: holdExpiresAt.toISOString(), updatedAt: nowIso() } },
    { returnDocument: "after" }
  );
  if (!held) return { error: "notPayable" };

  const seatLabels = booking.seats.map((seat) => seat.label);
  await ensureSeatClaimIndex();
  await releaseExpiredHolds(booking.tripId, seatLabels);

  try {
    await seatClaimsCollection.insertMany(
      seatLabels.map((seatLabel) => ({
        tripId: booking.tripId,
        seatLabel,
        bookingId: booking._id,
        expiresAt: holdExpiresAt,
        createdAt: new Date(),
      }))
    );
  } catch (error) {
    // Someone else holds or bought one of these seats: give back any we got and close the booking.
    await closeBooking(booking._id);
    if (error instanceof MongoServerError && error.code === DUPLICATE_KEY_ERROR) {
      return { error: "seatTaken" };
    }
    throw error;
  }

  return { booking: toBookingResponse(held) };
};

// The booking with this id, whoever owns it. Used when SSLCommerz reports back.
const findBookingById = (bookingId: string) => {
  if (!ObjectId.isValid(bookingId)) return null;
  return bookingsCollection.findOne({ _id: new ObjectId(bookingId) });
};

// The passenger's booking that is held and waiting to be paid, or null.
const findBookingToPay = async (passengerId: string, bookingId: string) => {
  const booking = await findOwnBooking(passengerId, bookingId);
  return booking?.status === "Awaiting Payment" && !holdHasEnded(booking) ? booking : null;
};

// Payment success: confirms the booking and keeps its seats for good, if the hold is still running.
// Call this only after SSLCommerz has validated the payment (decision 0021).
// The IPN and the customer's browser can both arrive at the same moment, so this is safe to run twice.
const confirmBooking = async (bookingId: string): Promise<ConfirmResult> => {
  const booking = await findBookingById(bookingId);
  if (!booking) return { error: "notFound" };

  if (booking.status === "Confirmed") return { booking: toBookingResponse(booking) };
  if (booking.status !== "Awaiting Payment") return { error: "notPayable" };

  // A transaction: both steps below are saved together, or neither is (SEC8-P-08).
  const now = nowIso();
  let confirmed = null as Booking | null;
  const session = client.startSession();
  try {
    await session.withTransaction(async () => {
      // 1. Confirm the booking, but only while its hold is still running.
      //    When two calls race, only one of them can change "Awaiting Payment" to "Confirmed".
      confirmed = await bookingsCollection.findOneAndUpdate(
        { _id: booking._id, status: "Awaiting Payment", holdExpiresAt: { $gt: now } },
        { $set: { status: "Confirmed", confirmedAt: now, holdExpiresAt: null, updatedAt: now } },
        { returnDocument: "after", session }
      );
      if (!confirmed) return; // lost the race or the hold ended: change nothing

      // 2. Keep its seats for good (a held seat has an expiry, a sold one has none).
      await seatClaimsCollection.updateMany(
        { bookingId: booking._id },
        { $set: { expiresAt: null } },
        { session }
      );
    });
  } finally {
    await session.endSession();
  }

  if (!confirmed) {
    // Lost the race: the other call already confirmed it. Nothing more to do.
    const latest = await findBookingById(bookingId);
    if (latest?.status === "Confirmed") return { booking: toBookingResponse(latest) };

    // The hold ran out before the payment came back: give the seats back and close the booking.
    if (latest?.status === "Awaiting Payment") {
      await closeBooking(booking._id);
      return { error: "holdEnded" };
    }
    return { error: "notPayable" };
  }

  return { booking: toBookingResponse(confirmed) };
};

// Payment failure: gives the seats back right away and closes the booking (decision 0020).
const releaseBooking = async (bookingId: string): Promise<ReleaseResult> => {
  const booking = await findBookingById(bookingId);
  if (!booking) return { error: "notFound" };

  if (booking.status === "Confirmed") return { error: "alreadyConfirmed" };
  if (booking.status === "Closed") return { booking: toBookingResponse(booking) };

  const closed = await closeBooking(booking._id);
  return { booking: toBookingResponse(closed ?? booking) };
};

// A passenger can read their own bookings only. A hold that ran out is closed on the way.
const getPassengerBooking = async (passengerId: string, bookingId: string) => {
  const booking = await findOwnBooking(passengerId, bookingId);
  if (!booking) return null;

  if (booking.status === "Awaiting Payment" && holdHasEnded(booking)) {
    const closed = await closeBooking(booking._id);
    return toBookingResponse(closed ?? booking);
  }
  return toBookingResponse(booking);
};

const getAllBookings = async () => bookingsCollection.find().toArray();

export const bookingsService = {
  getAllBookings,
  createBooking,
  holdBooking,
  findBookingById,
  findBookingToPay,
  confirmBooking,
  releaseBooking,
  getPassengerBooking,
};
