import { Router } from "express";
import { tripsController } from "./trip.controller.ts";

const tripsRouter = Router();

// Searching is public. Only booking needs a sign-in.
tripsRouter.get("/search", tripsController.searchTrips);
tripsRouter.get("/:busId/:routeIndex", tripsController.getTrip);

export default tripsRouter;
