import { Model } from 'mongoose';
import { IVeiculo } from './IVeiculo';
import { Veiculo } from './veiculo.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Acessorio } from 'src/acessorios/acessorio.schema';

@Injectable()
export class VeiculoRepository {
  constructor(
    @InjectModel(Veiculo.name) private readonly veiculoModel: Model<Veiculo>,
    @InjectModel(Acessorio.name)
    private readonly acessorioModel: Model<Acessorio>,
  ) {}

  async create(veiculo: IVeiculo) {
    const teste = new this.veiculoModel(veiculo);
    return teste.save();
  }

  async findAll() {
    const veiculos = await this.veiculoModel
      .find()
      .populate('acessorios')
      .exec();
    return veiculos;
  }

  async findById(id: string) {
    const veiculo = await this.veiculoModel
      .findById(id)
      .populate('acessorios')
      .exec();
    return veiculo;
  }

  async findAcessorioByID(id: string) {
    const acessorio = await this.acessorioModel.findById(id);
    return acessorio;
  }

  async update(id: string, veiculo: IVeiculo) {
    const veiculoAtualizado = await this.veiculoModel.findByIdAndUpdate(
      id,
      veiculo,
      { new: true },
    );
    return veiculoAtualizado;
  }

  async delete(id: string) {
    await this.acessorioModel.deleteMany({ idvVeiculo: id });
    await this.veiculoModel.findByIdAndDelete(id);
  }

  async addAcessorio(veiculoId: string, acessorioId: string) {
    const veiculo = await this.veiculoModel.findById(veiculoId);
    const acessorio = await this.acessorioModel.findById(acessorioId);

    if (!veiculo || !acessorio) {
      throw new Error('Veículo ou acessório não encontrado');
    }

    veiculo.acessorios = veiculo.acessorios || [];

    if (!veiculo.acessorios.includes(acessorio._id)) {
      veiculo.acessorios.push(acessorio._id);
      await veiculo.save();
    }

    acessorio.idVeiculo = veiculo._id.toString();
    await acessorio.save();
  }

  async removeAcessorio(veiculoId: string, acessorioId: string) {
    const veiculoAtualizado = await this.veiculoModel.findByIdAndUpdate(
      veiculoId,
      { $pull: { acessorios: acessorioId } },
      { new: true },
    );

    if (!veiculoAtualizado) {
      throw new Error('Veículo não encontrado');
    }

    await this.acessorioModel.findByIdAndDelete(acessorioId);

    return veiculoAtualizado;
  }
}
