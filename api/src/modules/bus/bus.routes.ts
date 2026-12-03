import express, { type Request, type Response, type NextFunction } from 'express';
import busController, { getAllBuses } from './bus.controller.ts';

const busRouter = express.Router();
busRouter.get('/', busController.getAllBuses);
export default busRouter;