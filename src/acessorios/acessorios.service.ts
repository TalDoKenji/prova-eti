import { Injectable } from '@nestjs/common';
import { IAcessorio } from './IAcessorio';
import { AcessorioRepository } from './acessorio.repository';
import acessorioSchema from './acessorio.schema';

@Injectable()
export class AcessoriosService {
  async create(acessorio: IAcessorio) {
    const novoAcessorio: IAcessorio =
      await AcessorioRepository.create(acessorio);
    return novoAcessorio;
  }

  async findAll() {
    const allAcessorios = await AcessorioRepository.findAll();
    return allAcessorios;
  }

  async findOne(id: string) {
    return await AcessorioRepository.findById(id);
  }

  async update(id: string, updatedAcessorio: IAcessorio) {
    const acessorio = await AcessorioRepository.update(id, updatedAcessorio);
    return acessorio;
  }

  async delete(id: string) {
    await acessorioSchema.deleteOne({ _id: id });
  }
}
