import { Router } from "express";
import verifyOperator from "../../../middleware/verifyOperator.ts";
import { operatorBusesController } from "./operator-bus.controller.ts";

const operatorBusesRouter = Router();

// Operators see and add their own buses only.
operatorBusesRouter.use(verifyOperator);

operatorBusesRouter.get("/templates", operatorBusesController.getTemplates);
operatorBusesRouter.get("/", operatorBusesController.getMyBuses);
operatorBusesRouter.post("/", operatorBusesController.createBus);

export default operatorBusesRouter;
