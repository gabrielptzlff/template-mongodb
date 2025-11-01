import { ICompras } from "./ICompras";
import { IEndereco } from "./IEndereco";

export interface ISale {
  nome: string;
  clienteVip: number;
  email?: string;
  telefone: string[];
  endereco?: IEndereco;
  compras?: ICompras;
}