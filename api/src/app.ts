import express, { type Express, type Request, type Response } from 'express';
import router from './routes/index.ts';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Cholo API is running');
});
app.use(express.json());
// SSLCommerz posts the payment result back as a form, not JSON.
app.use(express.urlencoded({ extended: false }));
app.use('/api/v1',router);

export default app;