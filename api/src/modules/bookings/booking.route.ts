import { Router } from "express";
import rateLimit from "../../../middleware/rateLimit.ts";
import verifyPassenger from "../../../middleware/verifyPassenger.ts";
import { bookingsController } from "./bookings.controller.ts";
import { db } from "../../config/db.ts";

const bookingsRouter = Router();
// Booking and holding seats: 20 a minute per passenger is plenty for a person, not for a script.
const limitBooking = rateLimit(20);

bookingsRouter.post('/', verifyPassenger, limitBooking, bookingsController.createBooking);
// bookingsRouter.get('/agg' , async (req, res) => {
//     // const pipeline = [
//     //     { $match: {status: 'Confirmed'}},
//     //     {$project:{trip:0, seats:0, _id:0}},
//     //     {$limit: 3}
//     // ]
//     // const pipeline = [
//     //     {
//     //         $group: {
//     //             _id: "$status",
//     //             count: { $sum: 1 },
//     //             totalPassengers: { $sum: { $size: '$seats' } }
//     //         }
            
//     //     }
//     // ]
//     const pipeline = [
//         {
//                 $addFields: {
//                     userObjectId: {
//                         $toObjectId: '$customerId'
//                     }
//                 }
//             },
//         {            
//             $lookup:{
//                 from: 'user',
//                 localField: 'userObjectId',
//                 foreignField: '_id',
//                 as: 'customer'
//             }
//         }
//     ]
//     const documents = await db.collection('bookings').aggregate(pipeline).toArray();
//     res.send({Data: documents});
// })
bookingsRouter.get('/:id', verifyPassenger, bookingsController.getMyBooking);
bookingsRouter.post('/:id/hold', verifyPassenger, limitBooking, bookingsController.holdBooking);


export default bookingsRouter;
