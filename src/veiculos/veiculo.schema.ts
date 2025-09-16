import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';

export type VeiculoDocument = HydratedDocument<Veiculo>;

@Schema()
export class Veiculo {
  @Prop()
  modelo: string;

  @Prop()
  anoFabricacao: number;

  @Prop()
  placa: string;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Acessorio' }],
    default: [],
  })
  acessorios: Types.ObjectId[];
}

export const VeiculoSchema = SchemaFactory.createForClass(Veiculo);
