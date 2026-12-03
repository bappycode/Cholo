import { type Request, type Response, type NextFunction } from 'express';
const verifyMe = (req: Request, res: Response, next: NextFunction) => {
  console.log('Verify Me Middleware');
  next();
}

export default verifyMe;