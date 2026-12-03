
import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export interface BusTrip {
  _id?: string | ObjectId;

  // Basic information
  name: string;
  number: string;

  // Route
  origin: {
    city: string;
    counter?: string;
    address?: string;
  };

  destination: {
    city: string;
    counter?: string;
    address?: string;
  };

  // Schedule
  departureTime: string;
  arrivalTime: string;
  timezone: string;

  // Pricing
  fare: number;
  currency: string;

  // Seats
  capacity: number;
  confirmedCount: number;

  // Status
  status: "scheduled" | "boarding" | "departed" | "completed" | "cancelled";

  // Relations
  operatorId: string;
  busId?: string;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

const busCollection = db.collection<BusTrip>('buses'); // Name of the collection in MongoDB

export default busCollection;
