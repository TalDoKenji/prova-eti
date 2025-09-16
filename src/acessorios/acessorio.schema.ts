import { model, Schema, Types } from 'mongoose';
import { IAcessorio } from './IAcessorio';

const acessorioSchema = new Schema({
  id: { type: Types.ObjectId },
  nome: { type: String, required: true },
});

export default model<IAcessorio>('Acessorios', acessorioSchema);
