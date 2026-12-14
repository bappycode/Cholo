import { bookingsCollection } from "../bookings/booking.model.ts";

// The bookings table of the admin and operator dashboards (decision 0027), newest booking first.
// No pagination yet: every matching booking is returned.
//
// An operator gets only the bookings on their own buses, and sees the passenger's name only.
// An admin gets every booking, with the passenger's email and the operator's name as well.
export const listBookings = async (viewer: { role: "ADMIN" } | { role: "OPERATOR"; operatorId: string }) => {
  const isAdmin = viewer.role === "ADMIN";
  const nowIso = new Date().toISOString();

  // Finds the user whose id is stored (as text) in `field`, and saves it as a one-item array in `as`.
  const lookupUser = (field: string, as: string) => ({
    $lookup: {
      from: "user",
      let: { userId: { $toObjectId: field } },
      pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$userId"] } } }, { $project: { name: 1, email: 1 } }],
      as,
    },
  });

  return bookingsCollection
    .aggregate([
      { $match: viewer.role === "OPERATOR" ? { operatorId: viewer.operatorId } : {} },
      { $sort: { createdAt: -1 } },
      lookupUser("$customerId", "passenger"),
      ...(isAdmin ? [lookupUser("$operatorId", "operator")] : []),
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" },
          createdAt: 1,
          passengerName: { $first: "$passenger.name" },
          ...(isAdmin
            ? { passengerEmail: { $first: "$passenger.email" }, operatorName: { $first: "$operator.name" } }
            : {}),
          trip: { from: 1, to: 1, date: 1, departureTime: 1, busName: 1 },
          seats: "$seats.label",
          totalChargedPaisa: 1,
          // A hold that ran out counts as Closed, like everywhere else in the app.
          status: {
            $cond: [
              { $and: [{ $eq: ["$status", "Awaiting Payment"] }, { $lte: ["$holdExpiresAt", nowIso] }] },
              "Closed",
              "$status",
            ],
          },
          refundStatus: { $ifNull: ["$refund.status", null] },
        },
      },
    ])
    .toArray();
};
