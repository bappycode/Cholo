import { Router } from "express";
import verifyPassenger from "../../../middleware/verifyPassenger.ts";
import { bookingsController } from "./bookings.controller.ts";
import { db } from "../../config/db.ts";

const bookingsRouter = Router();

bookingsRouter.get('/', bookingsController.getAllBookings);
bookingsRouter.post('/', verifyPassenger, bookingsController.createBooking);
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
bookingsRouter.post('/:id/hold', verifyPassenger, bookingsController.holdBooking);


export default bookingsRouter;
