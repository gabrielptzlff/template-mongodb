import { Router } from 'express';
import { SaleController } from './sale.controller';
import { SaleService } from './sale.service';
import { Db } from 'mongodb';

export function createSaleRouter(db: Db) {
  const router = Router();
  const service = new SaleService(db);
  const controller = new SaleController(service);

  router.get('/', (req, res) => controller.findAll(req, res));
  router.get('/search', (req, res) => controller.findOne(req, res));
  router.get('/vips', (req, res) => controller.findVips(req, res));
  router.get('/purchases/search', (req, res) => controller.findPurchasesByName(req, res));

  return router;
}
