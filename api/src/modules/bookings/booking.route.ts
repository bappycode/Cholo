import { Router } from "express";
import verifyPassenger from "../../../middleware/verifyPassenger.ts";
import { bookingsController } from "./bookings.controller.ts";

const bookingsRouter = Router();

bookingsRouter.get('/', bookingsController.getAllBookings);
bookingsRouter.post('/', verifyPassenger, bookingsController.createBooking);
bookingsRouter.get('/:id', verifyPassenger, bookingsController.getMyBooking);
bookingsRouter.post('/:id/hold', verifyPassenger, bookingsController.holdBooking);

export default bookingsRouter;
