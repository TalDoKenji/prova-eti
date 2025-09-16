import { Injectable } from '@nestjs/common';
import { IAcessorio } from './IAcessorio';
import { AcessorioRepository } from './acessorio.repository';

@Injectable()
export class AcessoriosService {
  constructor(private acessorioRepository: AcessorioRepository) {}

  async create(acessorio: IAcessorio) {
    const novoAcessorio: IAcessorio =
      await this.acessorioRepository.create(acessorio);
    return novoAcessorio;
  }

  async findAll() {
    const allAcessorios = await this.acessorioRepository.findAll();
    return allAcessorios;
  }

  async findOne(id: string) {
    return await this.acessorioRepository.findById(id);
  }

  async update(id: string, updatedAcessorio: IAcessorio) {
    const acessorio = await this.acessorioRepository.update(
      id,
      updatedAcessorio,
    );
    return acessorio;
  }

  async delete(id: string) {
    await this.acessorioRepository.delete(id);
  }
}
