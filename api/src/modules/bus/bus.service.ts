import type { Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import type { BusTrip } from './bus.model.ts'
import busCollection from './bus.model.ts'
const loadAllBuses = async(): Promise<BusTrip[]> =>{
    const cursor = busCollection.find();
return cursor.toArray()
}
export default {
    loadAllBuses
}