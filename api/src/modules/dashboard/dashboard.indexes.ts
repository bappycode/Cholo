import { bookingsCollection } from "../bookings/booking.model.ts";
import { operatorBusesCollection } from "../operator-buses/operator-bus.model.ts";
import paymentCollection from "../payment/payment.model.ts";
import { usersCollection } from "../users/user.model.ts";

// Indexes the dashboards need, so MongoDB jumps straight to the right documents
// instead of reading every one. createIndex does nothing if the index already exists,
// so this is safe to run every time the API starts.
//
// Rule of thumb: an index's first fields are the ones in the query's $match.
export const createDashboardIndexes = () =>
  Promise.all([
    // Passenger dashboard: { customerId, status }
    bookingsCollection.createIndex({ customerId: 1, status: 1 }),

    // Operator dashboard: { operatorId, status }, and confirmedAt for "last 30 days"
    bookingsCollection.createIndex({ operatorId: 1, status: 1, confirmedAt: 1 }),

    // Admin dashboard: { status } for sales, and confirmedAt for "last 30 days"
    bookingsCollection.createIndex({ status: 1, confirmedAt: 1 }),

    // Admin payment problems: only bookings that have a refund are in this index (sparse).
    bookingsCollection.createIndex({ "refund.status": 1 }, { sparse: true }),
    paymentCollection.createIndex({ valid: 1, status: 1 }),

    // Operator bus count
    operatorBusesCollection.createIndex({ operatorId: 1 }),

    // Admin users by role
    usersCollection.createIndex({ role: 1 }),

    // Bookings tables, newest first: the operator's own, and all of them for the admin
    bookingsCollection.createIndex({ operatorId: 1, createdAt: -1 }),
    bookingsCollection.createIndex({ createdAt: -1 }),
  ]);
