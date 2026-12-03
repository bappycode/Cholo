import { Router } from "express";
import { bookingsController } from "./bookings.controller.ts";

const bookingsRouter = Router();

bookingsRouter.get('/', bookingsController.getAllBookings);

export default bookingsRouter;