import { Injectable } from '@nestjs/common';
import { IVeiculo } from './IVeiculo';
import { VeiculoRepository } from './veiculo.repository';
import veiculoSchema from './veiculo.schema';

@Injectable()
export class VeiculosService {
  async create(veiculo: IVeiculo) {
    const novoVeiculo: IVeiculo = await VeiculoRepository.create(veiculo);
    return novoVeiculo;
  }

  async findAll() {
    const allVeiculos = await VeiculoRepository.findAll();
    return allVeiculos;
  }

  async findOne(id: string) {
    return await VeiculoRepository.findById(id);
  }

  async update(id: string, updatedVeiculo: IVeiculo) {
    const veiculo = await VeiculoRepository.update(id, updatedVeiculo);
    return veiculo;
  }

  async delete(id: string) {
    await veiculoSchema.deleteOne({ _id: id });
  }
}
