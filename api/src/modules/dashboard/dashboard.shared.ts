// Small pieces of aggregation pipeline that more than one dashboard uses.

// The trip's departure as one text: "2026-12-23 21:30". Compare it with nowDepartureText().
export const departsAt = { $concat: ["$trip.date", " ", "$trip.departureTime"] };

// How many seats a booking has.
export const seatCount = { $size: "$seats" };

// Sales per day for the last 30 days, by the day the booking was confirmed (Bangladesh time).
// `match` narrows it down, for example to one operator. Days with no sales are left out.
export const salesByDayPipeline = (match: Record<string, unknown>) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  return [
    // 1. Only confirmed bookings from the last 30 days.
    { $match: { ...match, status: "Confirmed", confirmedAt: { $gte: thirtyDaysAgo } } },

    // 2. Turn the confirmation time into a Bangladesh date, e.g. "2026-12-09".
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: { $toDate: "$confirmedAt" }, timezone: "Asia/Dhaka" },
        },
        bookings: { $sum: 1 },
        seatsSold: { $sum: seatCount },
        salesPaisa: { $sum: "$totalChargedPaisa" },
      },
    },

    // 3. Oldest day first, and call the field "day" instead of "_id".
    { $sort: { _id: 1 } },
    { $project: { _id: 0, day: "$_id", bookings: 1, seatsSold: 1, salesPaisa: 1 } },
  ];
};

// Page number from the query string (?page=2). Anything odd becomes page 1.
export const PAGE_SIZE = 20;
export const readPage = (value: unknown) => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};
