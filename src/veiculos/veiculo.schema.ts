import { model, Schema, Types } from 'mongoose';
import { IVeiculo } from './IVeiculo';

const veiculoSchema = new Schema({
  id: { type: Types.ObjectId },
  modelo: { type: String, required: true },
  anoFabricacao: { type: Number, required: true },
  placa: { type: String, required: true },
  acessorios: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Acessorios',
    },
  ],
});

export default model<IVeiculo>('Veiculos', veiculoSchema);
