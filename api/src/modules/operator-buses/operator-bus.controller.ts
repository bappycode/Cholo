import type { Request, Response } from "express";
import { BUS_TEMPLATES, toTemplateResponse } from "./bus-template.ts";
import { DEPARTURE_TIME, isSeatType, LIMITS, type BusRoute } from "./operator-bus.model.ts";
import { operatorBusesService, type NewOperatorBus } from "./operator-bus.service.ts";

const cleanText = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

const isLengthBetween = (text: string, { min, max }: { min: number; max: number }) =>
  text.length >= min && text.length <= max;

// Returns a route, or an error message for the person filling in the form.
const readRoute = (value: unknown, position: number): BusRoute | string => {
  const route = (value ?? {}) as Record<string, unknown>;
  const label = `Route ${position}`;
  const from = cleanText(route.from);
  const to = cleanText(route.to);
  const { departureTime, fareBdt } = route;

  if (!isLengthBetween(from, LIMITS.place) || !isLengthBetween(to, LIMITS.place)) {
    return `${label}: enter where it starts and where it ends.`;
  }
  if (from.toLowerCase() === to.toLowerCase()) {
    return `${label}: the start and the end must be different.`;
  }
  if (typeof departureTime !== "string" || !DEPARTURE_TIME.test(departureTime)) {
    return `${label}: enter the departure time.`;
  }
  if (
    !Number.isInteger(fareBdt) ||
    (fareBdt as number) < LIMITS.fareBdt.min ||
    (fareBdt as number) > LIMITS.fareBdt.max
  ) {
    return `${label}: the fare must be BDT ${LIMITS.fareBdt.min} to ${LIMITS.fareBdt.max}.`;
  }

  return { from, to, departureTime, farePaisa: (fareBdt as number) * 100 };
};

// Returns the cleaned input, or an error message for the person filling in the form.
const readNewBus = (body: Record<string, unknown>): NewOperatorBus | string => {
  const name = cleanText(body.name);
  const registrationNumber = cleanText(body.registrationNumber);
  const { seatType, templateId, routes } = body;

  if (!isLengthBetween(name, LIMITS.name)) {
    return `The bus name must be ${LIMITS.name.min} to ${LIMITS.name.max} characters.`;
  }
  if (!isLengthBetween(registrationNumber, LIMITS.registrationNumber)) {
    return `The registration number must be ${LIMITS.registrationNumber.min} to ${LIMITS.registrationNumber.max} characters.`;
  }
  if (!isSeatType(seatType)) return "Choose AC or Non-AC.";
  if (typeof templateId !== "string") return "Choose a seat layout.";
  if (
    !Array.isArray(routes) ||
    routes.length < LIMITS.routes.min ||
    routes.length > LIMITS.routes.max
  ) {
    return `Add ${LIMITS.routes.min} to ${LIMITS.routes.max} routes.`;
  }

  const cleanRoutes: BusRoute[] = [];
  for (const [index, value] of routes.entries()) {
    const route = readRoute(value, index + 1);
    if (typeof route === "string") return route;
    cleanRoutes.push(route);
  }

  return { name, registrationNumber, seatType, templateId, routes: cleanRoutes };
};

const getTemplates = (req: Request, res: Response) => {
  res.send({ templates: BUS_TEMPLATES.map(toTemplateResponse) });
};

const getMyBuses = async (req: Request, res: Response) => {
  const buses = await operatorBusesService.getOperatorBuses(res.locals.operatorId);
  res.send({ buses });
};

const createBus = async (req: Request, res: Response) => {
  const input = readNewBus(req.body ?? {});
  if (typeof input === "string") {
    res.status(400).send({ error: input });
    return;
  }

  const result = await operatorBusesService.createBus(res.locals.operatorId, input);
  if ("error" in result) {
    if (result.error === "templateNotFound") {
      res.status(400).send({ error: "Choose a seat layout from the list." });
    } else {
      res.status(409).send({ error: "A bus with this registration number already exists." });
    }
    return;
  }

  res.status(201).send({ bus: result.bus });
};

export const operatorBusesController = {
  getTemplates,
  getMyBuses,
  createBus,
};
