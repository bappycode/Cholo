import { buildLayout, findTemplate } from "./bus-template.ts";
import { operatorBusesCollection, type BusRoute, type OperatorBus, type SeatType } from "./operator-bus.model.ts";

export interface NewOperatorBus {
  name: string;
  registrationNumber: string;
  seatType: SeatType;
  templateId: string;
  routes: BusRoute[];
}

type CreateResult =
  | { bus: ReturnType<typeof toBusResponse> }
  | { error: "templateNotFound" | "duplicate" };

// A plate number is the same bus whatever the letter case.
const caseInsensitive = { collation: { locale: "en", strength: 2 } } as const;

const toBusResponse = (bus: OperatorBus) => ({
  id: bus._id!.toString(),
  name: bus.name,
  registrationNumber: bus.registrationNumber,
  seatType: bus.seatType,
  layout: bus.layout,
  seatCount: bus.seatCount,
  routes: bus.routes,
});

const getOperatorBuses = async (operatorId: string) => {
  const buses = await operatorBusesCollection.find({ operatorId }).sort({ createdAt: -1 }).toArray();
  return buses.map(toBusResponse);
};

const createBus = async (operatorId: string, input: NewOperatorBus): Promise<CreateResult> => {
  const template = findTemplate(input.templateId);
  if (!template) return { error: "templateNotFound" };

  const duplicate = await operatorBusesCollection.findOne(
    { registrationNumber: input.registrationNumber },
    caseInsensitive
  );
  if (duplicate) return { error: "duplicate" };

  const layout = buildLayout(template);
  const bus: OperatorBus = {
    operatorId,
    name: input.name,
    registrationNumber: input.registrationNumber,
    seatType: input.seatType,
    templateId: template.id,
    layout,
    seatCount: layout.join("").replace(/\./g, "").length,
    routes: input.routes,
    createdAt: new Date(),
  };
  const { insertedId } = await operatorBusesCollection.insertOne(bus);

  return { bus: toBusResponse({ ...bus, _id: insertedId }) };
};

export const operatorBusesService = {
  getOperatorBuses,
  createBus,
};
