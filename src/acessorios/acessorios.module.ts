import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Acessorio, acessorioSchema } from './acessorio.schema';
import { AcessoriosService } from './acessorios.service';
import { AcessoriosController } from './acessorios.controller';
import { AcessorioRepository } from './acessorio.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Acessorio.name, schema: acessorioSchema },
    ]),
  ],
  controllers: [AcessoriosController],
  providers: [AcessoriosService, AcessorioRepository],
  exports: [AcessoriosService, AcessorioRepository],
})
export class AcessoriosModule {}
