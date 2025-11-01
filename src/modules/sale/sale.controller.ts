import { Request, Response } from 'express';
import { SaleService } from './sale.service';

export class SaleController {
  constructor(private readonly service: SaleService) {}

  async findAll(req: Request, res: Response) {
    try {
      const sales = await this.service.findAll();

      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(sales, null, 2));
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar vendas', details: err });
    }
  }

  async findOne(req: Request, res: Response) {
    try {
      const { nome } = req.query;
      
      let sale = null;

      if (nome) {
        sale = await this.service.findByName(nome as string);
      }

      if (!sale) return res.status(404).json({ error: 'Venda não encontrada' });
      
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(sale, null, 2));
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar venda', details: err });
    }
  }

  async findPurchasesByName(req: Request, res: Response) {
    try {
      const { nome } = req.query;
      
      let sale = null;

      if (nome) {
        sale = await this.service.findByName(nome as string);
      }

      if (!sale) return res.status(404).json({ error: 'Venda não encontrada' });
      
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(sale.compras, null, 2));
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar venda', details: err });
    }
  }

  async findVips(req: Request, res: Response) {
    try {
      const sale = await this.service.findVips();

      if (!sale) return res.status(404).json({ error: 'Venda não encontrada' });
      
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(sale, null, 2));
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar venda', details: err });
    }
  }
}
