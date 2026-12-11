import { bookingsCollection } from "../bookings/booking.model.ts";
import { nowDepartureText } from "../trips/trip-date.ts";
import { departsAt, PAGE_SIZE, seatCount } from "./dashboard.shared.ts";

// Passenger dashboard (decision 0024). Every query is for the signed-in passenger only.

// Upcoming trips, trips taken, seats booked and money spent. Paid (Confirmed) bookings only.
const getSummary = async (passengerId: string) => {
  const now = nowDepartureText();

  const [summary] = await bookingsCollection
    .aggregate([
      // 1. This passenger's paid bookings. Uses the index { customerId, status }.
      { $match: { customerId: passengerId, status: "Confirmed" } },

      // 2. Add up everything into one result. $cond counts a booking only when the condition is true.
      {
        $group: {
          _id: null,
          upcomingTrips: { $sum: { $cond: [{ $gt: [departsAt, now] }, 1, 0] } },
          tripsTaken: { $sum: { $cond: [{ $lte: [departsAt, now] }, 1, 0] } },
          seatsBooked: { $sum: seatCount },
          totalSpentPaisa: { $sum: "$totalChargedPaisa" },
        },
      },
      { $project: { _id: 0 } },
    ])
    .toArray();

  // No paid bookings yet: $group returns nothing, so send zeros.
  return summary ?? { upcomingTrips: 0, tripsTaken: 0, seatsBooked: 0, totalSpentPaisa: 0 };
};

// The passenger's bookings, 20 per page. "upcoming" = the bus has not left yet; "past" = it has.
// Every status is included (Confirmed, Awaiting Payment, Closed) so the screen can show it.
const getBookings = async (passengerId: string, when: "upcoming" | "past", page: number) => {
  const now = nowDepartureText();
  const nowIso = new Date().toISOString();
  const isUpcoming = when === "upcoming";

  const [result] = await bookingsCollection
    .aggregate([
      // 1. This passenger's bookings. Uses the index { customerId, status }.
      { $match: { customerId: passengerId } },

      // 2. Work out when the bus leaves, then keep upcoming or past ones.
      { $addFields: { departsAt } },
      { $match: { departsAt: isUpcoming ? { $gt: now } : { $lte: now } } },

      // 3. Upcoming: soonest first. Past: most recent first.
      { $sort: { departsAt: isUpcoming ? 1 : -1 } },

      // 4. $facet runs two pipelines on the same bookings: one page of them, and the total count.
      {
        $facet: {
          items: [
            { $skip: (page - 1) * PAGE_SIZE },
            { $limit: PAGE_SIZE },
            {
              $project: {
                _id: 0,
                id: { $toString: "$_id" },
                // A hold that ran out counts as Closed, like everywhere else in the app.
                status: {
                  $cond: [
                    { $and: [{ $eq: ["$status", "Awaiting Payment"] }, { $lte: ["$holdExpiresAt", nowIso] }] },
                    "Closed",
                    "$status",
                  ],
                },
                trip: { from: 1, to: 1, date: 1, departureTime: 1, busName: 1 },
                seats: "$seats.label", // just the labels, e.g. ["4A", "4B"]
                totalChargedPaisa: 1,
                refundStatus: { $ifNull: ["$refund.status", null] },
              },
            },
          ],
          total: [{ $count: "count" }],
        },
      },
    ])
    .toArray();

  const total = result.total[0]?.count ?? 0;
  return { items: result.items, page, pageSize: PAGE_SIZE, total };
};

// Late payments that were given back (decision 0023), newest first.
const getRefunds = async (passengerId: string) => {
  return bookingsCollection
    .aggregate([
      // Uses the index { customerId, status }; then keeps bookings that have a refund.
      { $match: { customerId: passengerId, refund: { $ne: null } } },
      { $sort: { "refund.requestedAt": -1 } },
      {
        $project: {
          _id: 0,
          bookingId: { $toString: "$_id" },
          trip: { from: 1, to: 1, date: 1, departureTime: 1 },
          amountPaisa: "$refund.amountPaisa",
          status: "$refund.status", // requested = SSLCommerz is sending it back; failed = Cholo refunds by hand
          requestedAt: "$refund.requestedAt",
        },
      },
    ])
    .toArray();
};

export const passengerDashboard = { getSummary, getBookings, getRefunds };
