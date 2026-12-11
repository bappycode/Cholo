import { bookingsCollection } from "../bookings/booking.model.ts";
import { operatorBusesCollection } from "../operator-buses/operator-bus.model.ts";
import paymentCollection from "../payment/payment.model.ts";
import { usersCollection } from "../users/user.model.ts";
import { salesByDayPipeline, seatCount } from "./dashboard.shared.ts";

// Admin dashboard (decision 0024): the whole platform.

// Users by role, buses, bookings by status and ticket sales.
const getSummary = async () => {
  const [usersByRole, buses, bookings] = await Promise.all([
    usersCollection
      .aggregate([
        // Accounts made before roles existed have no role: they are passengers.
        { $group: { _id: { $ifNull: ["$role", "PASSENGER"] }, count: { $sum: 1 } } },
        { $project: { _id: 0, role: "$_id", count: 1 } },
      ])
      .toArray(),

    operatorBusesCollection.estimatedDocumentCount(), // fast count of the whole collection

    bookingsCollection
      .aggregate([
        // $facet: two summaries from one pass over the bookings.
        {
          $facet: {
            byStatus: [
              { $group: { _id: "$status", count: { $sum: 1 } } },
              { $project: { _id: 0, status: "$_id", count: 1 } },
            ],
            sales: [
              { $match: { status: "Confirmed" } },
              {
                $group: {
                  _id: null,
                  seatsSold: { $sum: seatCount },
                  ticketSalesPaisa: { $sum: "$totalChargedPaisa" },
                },
              },
              { $project: { _id: 0 } },
            ],
          },
        },
      ])
      .toArray(),
  ]);

  return {
    usersByRole,
    buses,
    bookingsByStatus: bookings[0].byStatus,
    ...(bookings[0].sales[0] ?? { seatsSold: 0, ticketSalesPaisa: 0 }),
  };
};

// For each operator: paid bookings, seats sold and ticket sales. Best-selling first.
const getSalesByOperator = async () => {
  return bookingsCollection
    .aggregate([
      // Uses the index { status, confirmedAt }.
      { $match: { status: "Confirmed" } },
      {
        $group: {
          _id: "$operatorId",
          bookings: { $sum: 1 },
          seatsSold: { $sum: seatCount },
          salesPaisa: { $sum: "$totalChargedPaisa" },
        },
      },
      { $sort: { salesPaisa: -1 } },

      // Look up the operator's name and email. operatorId is the user _id as text, so convert it.
      { $addFields: { operatorObjectId: { $toObjectId: "$_id" } } },
      {
        $lookup: {
          from: "user",
          localField: "operatorObjectId",
          foreignField: "_id",
          as: "operator",
        },
      },
      {
        $project: {
          _id: 0,
          operatorId: "$_id",
          name: { $first: "$operator.name" },
          email: { $first: "$operator.email" },
          bookings: 1, seatsSold: 1, salesPaisa: 1,
        },
      },
    ])
    .toArray();
};

// Paid bookings and ticket sales per day for the whole platform, last 30 days.
const getSalesByDay = async () => {
  return bookingsCollection.aggregate(salesByDayPipeline({})).toArray();
};

// Things an admin must look at (decision 0023):
// refunds SSLCommerz refused (refund them by hand) and payments that did not match their booking.
const getPaymentProblems = async () => {
  const [failedRefunds, mismatchedPayments] = await Promise.all([
    bookingsCollection
      .aggregate([
        // Uses the index { "refund.status" }.
        { $match: { "refund.status": "failed" } },
        { $sort: { "refund.requestedAt": -1 } },
        {
          $project: {
            _id: 0,
            bookingId: { $toString: "$_id" },
            customerId: 1,
            amountPaisa: "$refund.amountPaisa",
            requestedAt: "$refund.requestedAt",
            bankTranId: "$refund.sslcommerzResponse.bank_tran_id",
          },
        },
      ])
      .toArray(),

    paymentCollection
      .aggregate([
        // SSLCommerz said "paid" but the booking, amount or currency was wrong. Uses the index { valid, status }.
        { $match: { valid: false, status: { $in: ["VALID", "VALIDATED"] } } },
        { $sort: { createdAt: -1 } },
        {
          $project: {
            _id: 0,
            bookingId: 1,
            valId: 1,
            status: 1,
            paidAmount: "$sslcommerzResponse.currency_amount",
            paidCurrency: "$sslcommerzResponse.currency_type",
            createdAt: 1,
          },
        },
      ])
      .toArray(),
  ]);

  return { failedRefunds, mismatchedPayments };
};

export const adminDashboard = { getSummary, getSalesByOperator, getSalesByDay, getPaymentProblems };
