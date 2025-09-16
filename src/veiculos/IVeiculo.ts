import { Document } from 'mongoose';

export interface IVeiculo extends Document {
  modelo: string;
  anoFabricacao: number;
  placa: string;
  acessorios: string[];
}
