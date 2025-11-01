import express from 'express';
import { MongoClient } from 'mongodb';
import { createSaleRouter } from './modules/sale/sale.routes';

async function bootstrap() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('lojadb');

  const app = express();
  app.use(express.json());

  app.use('/sales', createSaleRouter(db));

  app.listen(3000, () => console.log('Server running on port 3000'));
}

bootstrap();
