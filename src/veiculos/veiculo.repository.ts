import { IAcessorio } from './../acessorios/IAcessorio';
import { IVeiculo } from './IVeiculo';
import veiculoSchema from './veiculo.schema';

export class VeiculoRepository {
  static async create(veiculo: IVeiculo): Promise<IVeiculo> {
    return await veiculoSchema.create(veiculo);
  }
  static async findAll() {
    return await veiculoSchema.find();
  }

  async findAll() {
    const veiculos = await veiculoSchema.find();
    return veiculos;
  }

  static async findById(id: string) {
    const veiculo = await veiculoSchema.findById(id);
    return veiculo;
  }

  static async update(id: string, veiculo: IVeiculo) {
    const veiculoAtualizado = await veiculoSchema.findByIdAndUpdate(
      id,
      veiculo,
      { new: true },
    );
    return veiculoAtualizado;
  }

  static async delete(id: string) {
    await veiculoSchema.findByIdAndDelete(id);
  }

  static async addAcessorio(acessorio: IAcessorio){
    
  }
}
