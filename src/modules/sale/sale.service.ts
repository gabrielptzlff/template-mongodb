import { Db, Collection } from 'mongodb';
import { ISale } from './interfaces/ISale';

export class SaleService {
  private readonly collection: Collection<ISale>;

  constructor(private readonly db: Db) {
    this.collection = db.collection<ISale>('vendas');
  }

  async findAll(): Promise<ISale[]> {
    return this.collection.find({}).toArray();
  }

  async findByName(name: string): Promise<ISale | null> {
    return this.collection.findOne({ nome: name});
  }

  async findVips(): Promise<Array<string> | []> {
    const resultTeste = this.collection.find(
      { clienteVip: 1 }, 
      { projection: 
        { nome: 1 }
    }).map((e) => {
      return e.nome
    }).toArray();
    
    return resultTeste;
  }

  async findPurchasesByName(name: string): Promise<ISale[] | []> {
    const result = this.collection.find(
      { clienteVip: 1 }, 
      { projection: 
        { nome: 1 }
    }).toArray();
    
    return result;
  }
}
