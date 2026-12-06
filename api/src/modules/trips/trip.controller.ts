import type { Request, Response } from "express";
import { isBookableDate, isDateText } from "./trip-date.ts";
import { tripsService } from "./trip.service.ts";

const cleanText = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

const searchTrips = async (req: Request, res: Response) => {
  const origin = cleanText(req.query.origin);
  const destination = cleanText(req.query.destination);
  const { date } = req.query;

  if (!origin || !destination) {
    res.status(400).send({ error: "Enter where you are going from and to." });
    return;
  }
  if (!isDateText(date) || !isBookableDate(date)) {
    res.status(400).send({ error: "Choose a travel date from today up to 60 days ahead." });
    return;
  }

  const trips = await tripsService.searchTrips(origin, destination, date);
  res.send({ trips });
};

const getTrip = async (req: Request<{ busId: string; routeIndex: string }>, res: Response) => {
  const { date } = req.query;

  if (!isDateText(date) || !isBookableDate(date)) {
    res.status(400).send({ error: "Choose a travel date from today up to 60 days ahead." });
    return;
  }

  const trip = await tripsService.getTrip(req.params.busId, Number(req.params.routeIndex), date);
  if (!trip) {
    res.status(404).send({ error: "This trip was not found." });
    return;
  }

  res.send({ trip });
};

export const tripsController = {
  searchTrips,
  getTrip,
};
