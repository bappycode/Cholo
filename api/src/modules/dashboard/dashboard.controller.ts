import type { Request, Response } from "express";
import { adminDashboard } from "./admin.service.ts";
import { listBookings } from "./booking-list.ts";
import { readPage } from "./dashboard.shared.ts";
import { operatorDashboard } from "./operator.service.ts";
import { passengerDashboard } from "./passenger.service.ts";

// Each handler: take the signed-in user's id (put there by verifyPassenger / verifyOperator),
// run one dashboard query, send the result. Money is always in paisa.

// ---- Passenger ----

const passengerSummary = async (req: Request, res: Response) => {
  res.send(await passengerDashboard.getSummary(res.locals.passengerId));
};

// GET /dashboard/passenger/bookings?when=past&page=2  (when defaults to upcoming)
const passengerBookings = async (req: Request, res: Response) => {
  const when = req.query.when === "past" ? "past" : "upcoming";
  const page = readPage(req.query.page);
  res.send(await passengerDashboard.getBookings(res.locals.passengerId, when, page));
};

const passengerRefunds = async (req: Request, res: Response) => {
  res.send({ refunds: await passengerDashboard.getRefunds(res.locals.passengerId) });
};

// ---- Operator ----

const operatorSummary = async (req: Request, res: Response) => {
  res.send(await operatorDashboard.getSummary(res.locals.operatorId));
};

const operatorSalesByBus = async (req: Request, res: Response) => {
  res.send({ buses: await operatorDashboard.getSalesByBus(res.locals.operatorId) });
};

const operatorSalesByDay = async (req: Request, res: Response) => {
  res.send({ days: await operatorDashboard.getSalesByDay(res.locals.operatorId) });
};

const operatorUpcomingTrips = async (req: Request, res: Response) => {
  res.send({ trips: await operatorDashboard.getUpcomingTrips(res.locals.operatorId) });
};

const operatorBookings = async (req: Request, res: Response) => {
  res.send({ bookings: await listBookings({ role: "OPERATOR", operatorId: res.locals.operatorId }) });
};

// ---- Admin ----

const adminSummary = async (req: Request, res: Response) => {
  res.send(await adminDashboard.getSummary());
};

const adminSalesByOperator = async (req: Request, res: Response) => {
  res.send({ operators: await adminDashboard.getSalesByOperator() });
};

const adminSalesByDay = async (req: Request, res: Response) => {
  res.send({ days: await adminDashboard.getSalesByDay() });
};

const adminPaymentProblems = async (req: Request, res: Response) => {
  res.send(await adminDashboard.getPaymentProblems());
};

const adminBookings = async (req: Request, res: Response) => {
  res.send({ bookings: await listBookings({ role: "ADMIN" }) });
};

export const dashboardController = {
  passengerSummary, passengerBookings, passengerRefunds,
  operatorSummary, operatorSalesByBus, operatorSalesByDay, operatorUpcomingTrips, operatorBookings,
  adminSummary, adminSalesByOperator, adminSalesByDay, adminPaymentProblems, adminBookings,
};
