import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import helmet from 'helmet';
import router from './routes/index.ts';

const app: Express = express();
// Standard security headers, and stops advertising that this is Express.
app.use(helmet());

app.get('/', (req: Request, res: Response) => {
  res.send('Cholo API is running');
});
app.use(express.json());
// SSLCommerz posts the payment result back as a form, not JSON.
app.use(express.urlencoded({ extended: false }));
app.use('/api/v1',router);

// Last stop for errors: log the details here, tell the caller nothing about the code.
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  const status = error.status ?? 500; // for example 400 for a body that is not valid JSON
  if (status >= 500) console.error(error);
  res.status(status).send({ error: status >= 500 ? 'Something went wrong.' : 'That request is not valid.' });
});

export default app;