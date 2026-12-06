import { ObjectId } from "mongodb";
import { activeClaimFilter, seatClaimsCollection } from "../bookings/seat-claim.model.ts";
import { buildSeatRows } from "../operator-buses/bus-template.ts";
import { operatorBusesCollection, type OperatorBus } from "../operator-buses/operator-bus.model.ts";
import { hasDeparted } from "./trip-date.ts";

// A trip is one route of one bus on one date.
export const makeTripId = (busId: string, routeIndex: number, date: string) =>
  `${busId}:${routeIndex}:${date}`;

const caseInsensitive = { collation: { locale: "en", strength: 2 } } as const;

const toTripSummary = (bus: OperatorBus, routeIndex: number, date: string, seatsLeft: number) => {
  const route = bus.routes[routeIndex];
  return {
    busId: bus._id!.toString(),
    routeIndex,
    busName: bus.name,
    seatType: bus.seatType,
    seatCount: bus.seatCount,
    seatsLeft,
    date,
    from: route.from,
    to: route.to,
    departureTime: route.departureTime,
    farePaisa: route.farePaisa,
  };
};

const countSeatsLeft = async (bus: OperatorBus, routeIndex: number, date: string) => {
  const tripId = makeTripId(bus._id!.toString(), routeIndex, date);
  const claimed = await seatClaimsCollection.countDocuments(activeClaimFilter(tripId));
  return bus.seatCount - claimed;
};

const searchTrips = async (origin: string, destination: string, date: string) => {
  const buses = await operatorBusesCollection
    .find({ routes: { $elemMatch: { from: origin, to: destination } } }, caseInsensitive)
    .toArray();

  const sameText = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

  const trips = await Promise.all(
    buses.flatMap((bus) =>
      bus.routes.flatMap((route, routeIndex) =>
        sameText(route.from, origin) && sameText(route.to, destination) && !hasDeparted(date, route.departureTime)
          ? [countSeatsLeft(bus, routeIndex, date).then((seatsLeft) => toTripSummary(bus, routeIndex, date, seatsLeft))]
          : []
      )
    )
  );

  return trips.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
};

// The bus and route a trip is made of, or null when there is no such trip.
export const findTripBus = async (busId: string, routeIndex: number) => {
  if (!ObjectId.isValid(busId) || !Number.isInteger(routeIndex)) return null;

  const bus = await operatorBusesCollection.findOne({ _id: new ObjectId(busId) });
  return bus?.routes[routeIndex] ? bus : null;
};

const getTrip = async (busId: string, routeIndex: number, date: string) => {
  const bus = await findTripBus(busId, routeIndex);
  if (!bus) return null;

  const claims = await seatClaimsCollection
    .find(activeClaimFilter(makeTripId(busId, routeIndex, date)))
    .toArray();
  const takenSeats = new Set(claims.map((claim) => claim.seatLabel));

  const rows = buildSeatRows(bus.layout).map((row) =>
    row.map((label) => (label ? { label, taken: takenSeats.has(label) } : null))
  );

  return {
    ...toTripSummary(bus, routeIndex, date, bus.seatCount - takenSeats.size),
    rows,
    departed: hasDeparted(date, bus.routes[routeIndex].departureTime),
  };
};

export const tripsService = {
  searchTrips,
  getTrip,
};
