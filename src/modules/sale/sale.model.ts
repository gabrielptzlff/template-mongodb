import { Schema, model } from 'mongoose';
import { ISale } from './interfaces/ISale';

const SaleSchema = new Schema<ISale>({
  nome: { type: String, required: true },
  clienteVip: { type: Number, required: true },
  email: { type: String },
  telefone: { type: [String], required: true },
  endereco: { type: Schema.Types.Mixed, required: false },
  compras: { type: Schema.Types.Mixed, required: false },
});

export const Sale = model<ISale>('Venda', SaleSchema);
