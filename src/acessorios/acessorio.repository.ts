import { Model } from 'mongoose';
import { IAcessorio } from './IAcessorio';
import { Acessorio } from './acessorio.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AcessorioRepository {
  constructor(
    @InjectModel(Acessorio.name)
    private acessorioModel: Model<Acessorio>,
  ) {}
  async create(acessorio: IAcessorio): Promise<IAcessorio> {
    return await this.acessorioModel.create(acessorio);
  }

  async findAll() {
    const acessorio = await this.acessorioModel.find();
    return acessorio;
  }

  async findById(id: string) {
    const acessorio = await this.acessorioModel.findById(id);
    return acessorio;
  }

  async update(id: string, acessorio: IAcessorio) {
    const acessorioAtualizado = await this.acessorioModel.findByIdAndUpdate(
      id,
      acessorio,
      { new: true },
    );
    return acessorioAtualizado;
  }

  async delete(id: string) {
    await this.acessorioModel.findByIdAndDelete(id);
  }
}
