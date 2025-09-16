import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type AcessorioDocument = HydratedDocument<Acessorio>;

@Schema()
export class Acessorio {
  @Prop()
  nome: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Veiculo' })
  idVeiculo: string | undefined;
}

export const acessorioSchema = SchemaFactory.createForClass(Acessorio);
