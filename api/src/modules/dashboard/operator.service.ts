import { bookingsCollection } from "../bookings/booking.model.ts";
import { operatorBusesCollection } from "../operator-buses/operator-bus.model.ts";
import { nowDepartureText } from "../trips/trip-date.ts";
import { departsAt, salesByDayPipeline, seatCount } from "./dashboard.shared.ts";

// Operator dashboard (decision 0024). Every query is for the signed-in operator's own buses only.
// Money is ticket sales: no commission is taken off until the rate is decided (RQ-03).

// Buses, paid bookings, seats sold and ticket sales.
const getSummary = async (operatorId: string) => {
  const [buses, sales] = await Promise.all([
    // Uses the index { operatorId }.
    operatorBusesCollection.countDocuments({ operatorId }),

    bookingsCollection
      .aggregate([
        // Uses the index { operatorId, status, confirmedAt }.
        { $match: { operatorId, status: "Confirmed" } },
        {
          $group: {
            _id: null,
            confirmedBookings: { $sum: 1 },
            seatsSold: { $sum: seatCount },
            ticketSalesPaisa: { $sum: "$totalChargedPaisa" },
          },
        },
        { $project: { _id: 0 } },
      ])
      .toArray(),
  ]);

  return { buses, ...(sales[0] ?? { confirmedBookings: 0, seatsSold: 0, ticketSalesPaisa: 0 }) };
};

// For each bus and route: paid bookings, seats sold and ticket sales. Best-selling first.
const getSalesByBus = async (operatorId: string) => {
  return bookingsCollection
    .aggregate([
      { $match: { operatorId, status: "Confirmed" } },

      // One group per bus + route. $first copies the names from the booking's trip snapshot.
      {
        $group: {
          _id: { busId: "$trip.busId", routeIndex: "$trip.routeIndex" },
          busName: { $first: "$trip.busName" },
          from: { $first: "$trip.from" },
          to: { $first: "$trip.to" },
          bookings: { $sum: 1 },
          seatsSold: { $sum: seatCount },
          salesPaisa: { $sum: "$totalChargedPaisa" },
        },
      },
      { $sort: { salesPaisa: -1 } },
      {
        $project: {
          _id: 0,
          busId: "$_id.busId",
          routeIndex: "$_id.routeIndex",
          busName: 1, from: 1, to: 1, bookings: 1, seatsSold: 1, salesPaisa: 1,
        },
      },
    ])
    .toArray();
};

// Paid bookings and ticket sales per day, last 30 days (for a chart).
const getSalesByDay = async (operatorId: string) => {
  return bookingsCollection.aggregate(salesByDayPipeline({ operatorId })).toArray();
};

// Trips that have not left yet and have at least one seat sold, soonest first (next 20).
// Trips run every day, so a trip with no sales yet has no booking to show it from.
const getUpcomingTrips = async (operatorId: string) => {
  const now = nowDepartureText();

  return bookingsCollection
    .aggregate([
      // 1. Paid bookings for trips that have not left yet.
      { $match: { operatorId, status: "Confirmed" } },
      { $addFields: { departsAt } },
      { $match: { departsAt: { $gt: now } } },

      // 2. One group per trip (bus + route + date).
      {
        $group: {
          _id: "$tripId",
          busId: { $first: "$trip.busId" },
          busName: { $first: "$trip.busName" },
          from: { $first: "$trip.from" },
          to: { $first: "$trip.to" },
          date: { $first: "$trip.date" },
          departureTime: { $first: "$trip.departureTime" },
          departsAt: { $first: "$departsAt" },
          seatsSold: { $sum: seatCount },
        },
      },
      { $sort: { departsAt: 1 } },
      { $limit: 20 },

      // 3. Look up the bus to get its total number of seats.
      //    busId is stored as text, the bus _id is an ObjectId, so convert it first.
      { $addFields: { busObjectId: { $toObjectId: "$busId" } } },
      {
        $lookup: {
          from: "operatorBuses",
          localField: "busObjectId",
          foreignField: "_id",
          as: "bus",
        },
      },
      {
        $project: {
          _id: 0,
          tripId: "$_id",
          busName: 1, from: 1, to: 1, date: 1, departureTime: 1, seatsSold: 1,
          totalSeats: { $first: "$bus.seatCount" }, // $lookup gives an array; take its first item
        },
      },
    ])
    .toArray();
};

export const operatorDashboard = { getSummary, getSalesByBus, getSalesByDay, getUpcomingTrips };
