import { Injectable } from '@nestjs/common';
import { IVeiculo } from './IVeiculo';
import { VeiculoRepository } from './veiculo.repository';

@Injectable()
export class VeiculosService {
  constructor(private readonly veiculoRepository: VeiculoRepository) {}

  async create(veiculo: IVeiculo) {
    const novoVeiculo = await this.veiculoRepository.create(veiculo);
    return novoVeiculo;
  }

  async findAll() {
    const allVeiculos = await this.veiculoRepository.findAll();
    return allVeiculos;
  }

  async findOne(id: string) {
    return await this.veiculoRepository.findById(id);
  }

  async update(id: string, updatedVeiculo: IVeiculo) {
    const veiculo = await this.veiculoRepository.update(id, updatedVeiculo);
    return veiculo;
  }

  async addAcessorio(veiculoId: string, acessorioId: string) {
    const veiculoupdated = await this.veiculoRepository.addAcessorio(
      veiculoId,
      acessorioId,
    );
    return veiculoupdated;
  }

  async removeAcessorio(veiculoId: string, acessorioId: string) {
    const veiculoupdated = await this.veiculoRepository.removeAcessorio(
      veiculoId,
      acessorioId,
    );
    return veiculoupdated;
  }

  async delete(id: string) {
    await this.veiculoRepository.delete(id);
  }
}
