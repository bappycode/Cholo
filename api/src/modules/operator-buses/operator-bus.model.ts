import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export const SEAT_TYPES = ["AC", "Non-AC"] as const;
export type SeatType = (typeof SEAT_TYPES)[number];

export const isSeatType = (value: unknown): value is SeatType =>
  SEAT_TYPES.includes(value as SeatType);

export const LIMITS = {
  name: { min: 2, max: 60 },
  registrationNumber: { min: 4, max: 30 },
  routes: { min: 1, max: 5 },
  place: { min: 2, max: 40 },
  fareBdt: { min: 1, max: 50000 },
} as const;

// "HH:mm" in Bangladesh time, 24-hour.
export const DEPARTURE_TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export interface BusRoute {
  from: string;
  to: string;
  departureTime: string;
  farePaisa: number; // money is stored as integer paisa
}

export interface OperatorBus {
  _id?: ObjectId;
  operatorId: string;
  name: string;
  registrationNumber: string;
  seatType: SeatType;
  templateId: string;
  layout: string[];
  seatCount: number;
  routes: BusRoute[];
  createdAt: Date;
}

export const operatorBusesCollection = db.collection<OperatorBus>("operatorBuses");
