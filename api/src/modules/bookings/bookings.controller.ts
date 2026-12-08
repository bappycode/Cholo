import type { Request, Response } from "express";
import { isBookableDate, isDateText } from "../trips/trip-date.ts";
import { bookingsService, MAX_SEATS_PER_BOOKING } from "./booking.service.ts";

const getAllBookings = async (req: Request, res: Response) => {
    const bookings = await bookingsService.getAllBookings();
    res.send({Data: bookings});
}

const createBooking = async (req: Request, res: Response) => {
  const { busId, routeIndex, date, seats } = req.body ?? {};

  if (typeof busId !== "string" || !Number.isInteger(routeIndex) || !isDateText(date) || !isBookableDate(date)) {
    res.status(400).send({ error: "This trip is not valid. Search again." });
    return;
  }
  if (!Array.isArray(seats) || seats.length === 0 || !seats.every((seat) => typeof seat === "string")) {
    res.status(400).send({ error: "Choose at least one seat." });
    return;
  }
  if (seats.length > MAX_SEATS_PER_BOOKING) {
    res.status(400).send({ error: `You can book up to ${MAX_SEATS_PER_BOOKING} seats at a time.` });
    return;
  }

  const result = await bookingsService.createBooking(res.locals.passengerId, { busId, routeIndex, date, seats });

  if ("error" in result) {
    const failures = {
      tripNotFound: [404, "This trip was not found."],
      departed: [409, "This bus has already left."],
      invalidSeats: [400, "Those seats are not valid for this bus."],
      seatTaken: [409, "One of those seats was just taken. Please choose again."],
    } as const;
    const [status, error] = failures[result.error];
    res.status(status).send({ error, code: result.error });
    return;
  }

  res.status(201).send({ booking: result.booking });
};

// Pay: hold the seats while the passenger pays.
const holdBooking = async (req: Request<{ id: string }>, res: Response) => {
  const result = await bookingsService.holdBooking(res.locals.passengerId, req.params.id);

  if ("error" in result) {
    const failures = {
      notFound: [404, "Booking not found."],
      notPayable: [409, "This booking can no longer be paid. Please choose your seats again."],
      departed: [409, "This bus has already left."],
      seatTaken: [409, "One of those seats was just taken. Please choose again."],
    } as const;
    const [status, error] = failures[result.error];
    res.status(status).send({ error, code: result.error });
    return;
  }

  res.send({ booking: result.booking });
};

const getMyBooking = async (req: Request<{ id: string }>, res: Response) => {
  const booking = await bookingsService.getPassengerBooking(res.locals.passengerId, req.params.id);
  if (!booking) {
    res.status(404).send({ error: "Booking not found." });
    return;
  }

  res.send({ booking });
};

export const bookingsController = {
    getAllBookings,
    createBooking,
    holdBooking,
    getMyBooking,
}
