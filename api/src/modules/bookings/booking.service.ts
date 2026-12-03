import { bookingsCollection } from "./booking.model.ts";
const getAllBookings = async ()=> {
    const cursor = bookingsCollection.find().toArray();
    return cursor;
}

export const bookingsService = {
    getAllBookings,
}