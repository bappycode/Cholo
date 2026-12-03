import express, { type Request, type Response, type NextFunction } from 'express';

const availabilityRouter = express.Router();
availabilityRouter.get('/', (req: Request, res: Response, next: NextFunction) => {
  res.send('Availability Home Route');
});
availabilityRouter.get('/slots', (req: Request, res: Response, next: NextFunction) => {
  res.send({"message": "Available slots route"});
});
export default availabilityRouter;