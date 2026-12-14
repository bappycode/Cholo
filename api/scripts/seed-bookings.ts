// Test data: saves 100 bookings on the existing buses, for the existing passengers.
//
//   npx tsx scripts/seed-bookings.ts           add them
//   npx tsx scripts/seed-bookings.ts --remove  delete them again
//
// Every booking made here has an idempotencyKey starting with "seed-", which is how --remove finds them.
// No payments are created: these bookings never went through SSLCommerz.
import { randomUUID } from "node:crypto";
import { ObjectId } from "mongodb";
import { db, disconnectFromMongoDB } from "../src/config/db.ts";
import { bookingsCollection, type Booking, type BookingStatus } from "../src/modules/bookings/booking.model.ts";
import { ensureSeatClaimIndex, seatClaimsCollection, type SeatClaim } from "../src/modules/bookings/seat-claim.model.ts";
import { buildSeatRows } from "../src/modules/operator-buses/bus-template.ts";
import { operatorBusesCollection } from "../src/modules/operator-buses/operator-bus.model.ts";

const SEED = /^seed-/;
const DAY = 24 * 60 * 60 * 1000;

// 100 bookings: 70 paid, 20 closed without payment, 10 booked but not paid yet.
const STATUSES: BookingStatus[] = [
  ...Array<BookingStatus>(70).fill("Confirmed"),
  ...Array<BookingStatus>(20).fill("Closed"),
  ...Array<BookingStatus>(10).fill("Initiated"),
];

const randomInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const pick = <T>(items: T[]) => items[randomInt(0, items.length - 1)]!;

// "YYYY-MM-DD" in Bangladesh time (UTC+6), this many days from today.
const dateFromToday = (days: number) => new Date(Date.now() + 6 * 60 * 60 * 1000 + days * DAY).toISOString().slice(0, 10);

const remove = async () => {
  const seeded = await bookingsCollection.find({ idempotencyKey: SEED }, { projection: { _id: 1 } }).toArray();
  const ids = seeded.map((booking) => booking._id);
  await seatClaimsCollection.deleteMany({ bookingId: { $in: ids } });
  await bookingsCollection.deleteMany({ _id: { $in: ids } });
  console.log(`Removed ${ids.length} test bookings and their seats.`);
};

const add = async () => {
  if (await bookingsCollection.countDocuments({ idempotencyKey: SEED })) {
    console.log("Test bookings are already there. Run with --remove first.");
    return;
  }

  const buses = await operatorBusesCollection.find().toArray();
  const passengers = await db.collection("user").find({ role: { $nin: ["OPERATOR", "ADMIN"] } }).toArray();
  if (!buses.length || !passengers.length) throw new Error("Add at least one bus and one passenger first.");

  await ensureSeatClaimIndex();

  // Seats already taken per trip, so no seat is ever sold twice.
  const taken = new Set((await seatClaimsCollection.find().toArray()).map((claim) => `${claim.tripId} ${claim.seatLabel}`));

  const bookings: Booking[] = [];
  const claims: SeatClaim[] = [];

  while (bookings.length < STATUSES.length) {
    const status = STATUSES[bookings.length]!;
    const bus = pick(buses);
    const routeIndex = randomInt(0, bus.routes.length - 1);
    const route = bus.routes[routeIndex]!;

    // Trips from 20 days ago to 20 days ahead. An unpaid booking only makes sense for a coming trip.
    const day = status === "Initiated" ? randomInt(1, 20) : randomInt(-20, 20);
    const date = dateFromToday(day);
    const tripId = `${bus._id!.toString()}:${routeIndex}:${date}`;

    // One to three free seats.
    const freeSeats = buildSeatRows(bus.layout).flat().filter((label): label is string => !!label && !taken.has(`${tripId} ${label}`));
    const seatCount = pick([1, 1, 1, 2, 2, 3]);
    if (freeSeats.length < seatCount) continue;
    const labels = freeSeats.sort(() => Math.random() - 0.5).slice(0, seatCount);

    // Booked in the last 25 days, and always before the bus left.
    const departs = new Date(`${date}T${route.departureTime}:00+06:00`).getTime();
    const created = new Date(Math.min(Date.now(), departs) - randomInt(1, 5 * 24) * 60 * 60 * 1000);
    const createdAt = created.toISOString();

    const _id = new ObjectId();
    const totalPaisa = route.farePaisa * seatCount;

    bookings.push({
      _id,
      customerId: pick(passengers)._id.toString(),
      tripId,
      trip: {
        busId: bus._id!.toString(),
        routeIndex,
        date,
        busName: bus.name,
        from: route.from,
        to: route.to,
        departureTime: route.departureTime,
      },
      operatorId: bus.operatorId,
      seats: labels.map((label) => ({
        seatId: label,
        label,
        seatTypeKey: bus.seatType === "AC" ? "ac" : "non-ac",
        farePaisa: route.farePaisa,
      })),
      status,
      fareTotalPaisa: totalPaisa,
      creditAppliedPaisa: 0,
      totalChargedPaisa: totalPaisa,
      paymentId: null,
      idempotencyKey: `seed-${randomUUID()}`,
      holdExpiresAt: null,
      confirmedAt: status === "Confirmed" ? createdAt : null,
      commission: null,
      createdAt,
      updatedAt: createdAt,
    });

    // Only a paid booking keeps its seats (no expiry means sold).
    if (status === "Confirmed") {
      for (const seatLabel of labels) {
        taken.add(`${tripId} ${seatLabel}`);
        claims.push({ tripId, seatLabel, bookingId: _id, expiresAt: null, createdAt: created });
      }
    }
  }

  await bookingsCollection.insertMany(bookings);
  await seatClaimsCollection.insertMany(claims);
  console.log(`Saved ${bookings.length} test bookings and ${claims.length} sold seats.`);
};

await (process.argv.includes("--remove") ? remove() : add());
await disconnectFromMongoDB();
