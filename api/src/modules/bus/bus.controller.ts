import { type Request, type Response } from 'express';
import loadBuses from './bus.service.ts';
export const getAllBuses = async (req: Request, res: Response) => {
    const buses = await loadBuses.loadAllBuses();
    res.send({ buses });
}

export default { 
    getAllBuses
}