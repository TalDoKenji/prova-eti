import { Module } from '@nestjs/common';
import { AcessoriosService } from './acessorios.service';
import { AcessoriosController } from './acessorios.controller';

@Module({
  controllers: [AcessoriosController],
  providers: [AcessoriosService],
})
export class AcessoriosModule {}
