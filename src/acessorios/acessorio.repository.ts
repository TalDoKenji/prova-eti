import { IAcessorio } from './IAcessorio';
import acessorioSchema from './acessorio.schema';

export class AcessorioRepository {
  static async create(acessorio: IAcessorio): Promise<IAcessorio> {
    return await acessorioSchema.create(acessorio);
  }
  static async findAll() {
    return await acessorioSchema.find();
  }

  async findAll() {
    const acessorio = await acessorioSchema.find();
    return acessorio;
  }

  static async findById(id: string) {
    const acessorio = await acessorioSchema.findById(id);
    return acessorio;
  }

  static async update(id: string, acessorio: IAcessorio) {
    const acessorioAtualizado = await acessorioSchema.findByIdAndUpdate(
      id,
      acessorio,
      { new: true },
    );
    return acessorioAtualizado;
  }

  static async delete(id: string) {
    await acessorioSchema.findByIdAndDelete(id);
  }
}
