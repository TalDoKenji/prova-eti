import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Veiculo, VeiculoSchema } from './veiculo.schema';
import { VeiculosController } from './veiculos.controller';
import { VeiculosService } from './veiculos.service';
import { VeiculoRepository } from './veiculo.repository';
import { Acessorio, acessorioSchema } from 'src/acessorios/acessorio.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Veiculo.name, schema: VeiculoSchema }]),
    MongooseModule.forFeature([
      { name: Acessorio.name, schema: acessorioSchema },
    ]),
  ],
  controllers: [VeiculosController],
  providers: [VeiculosService, VeiculoRepository],
  exports: [VeiculosService, VeiculoRepository],
})
export class VeiculosModule {}
