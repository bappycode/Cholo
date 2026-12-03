import type { Request, Response } from "express";
import { bookingsService } from "./booking.service.ts";
const getAllBookings = async (req: Request, res: Response) => {
    const bookings = await bookingsService.getAllBookings();
    res.send({Data: bookings});
}

export const bookingsController = {
    getAllBookings,
}