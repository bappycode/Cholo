import { Router } from "express";
import verifyAdmin from "../../../middleware/verifyAdmin.ts";
import verifyOperator from "../../../middleware/verifyOperator.ts";
import verifyPassenger from "../../../middleware/verifyPassenger.ts";
import { dashboardController as c } from "./dashboard.controller.ts";

// All under /api/v1/dashboard. Each role sees only its own dashboard.
const dashboardRouter = Router();

// Passenger: their own bookings only.
dashboardRouter.get("/passenger/summary", verifyPassenger, c.passengerSummary);
dashboardRouter.get("/passenger/bookings", verifyPassenger, c.passengerBookings);
dashboardRouter.get("/passenger/refunds", verifyPassenger, c.passengerRefunds);

// Operator: their own buses and bookings only.
dashboardRouter.get("/operator/summary", verifyOperator, c.operatorSummary);
dashboardRouter.get("/operator/sales-by-bus", verifyOperator, c.operatorSalesByBus);
dashboardRouter.get("/operator/sales-by-day", verifyOperator, c.operatorSalesByDay);
dashboardRouter.get("/operator/upcoming-trips", verifyOperator, c.operatorUpcomingTrips);
dashboardRouter.get("/operator/bookings", verifyOperator, c.operatorBookings);

// Admin: the whole platform.
dashboardRouter.get("/admin/summary", verifyAdmin, c.adminSummary);
dashboardRouter.get("/admin/sales-by-operator", verifyAdmin, c.adminSalesByOperator);
dashboardRouter.get("/admin/sales-by-day", verifyAdmin, c.adminSalesByDay);
dashboardRouter.get("/admin/payment-problems", verifyAdmin, c.adminPaymentProblems);
dashboardRouter.get("/admin/bookings", verifyAdmin, c.adminBookings);

export default dashboardRouter;
