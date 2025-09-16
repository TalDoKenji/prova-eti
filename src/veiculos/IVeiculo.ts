import { Document } from 'mongoose';
import { Acessorio } from 'src/acessorios/acessorio.schema';

export interface IVeiculo extends Document {
  modelo: string;
  anoFabricacao: number;
  placa: string;
  acessorios: Acessorio[];
}
