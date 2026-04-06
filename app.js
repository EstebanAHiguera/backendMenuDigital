import 'dotenv/config';
import express, {json} from 'express';
import cors from 'cors';
import { connectDB } from './Config/db.js';
import {productRouter} from './routes/ProductRoute.js';

const app = express();
connectDB();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.disable('x-powered-by');



app.use('/api/products', productRouter);

const PORT = process.env.PORT ?? 3000;

app.get('/', (req, res) => {
  res.send('Servidor funcionando 🚀');
});



app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`);
});
