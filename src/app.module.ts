import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VeiculosController } from './veiculos/veiculos.controller';
import { VeiculosService } from './veiculos/veiculos.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AcessoriosModule } from './acessorios/acessorios.module';
import { AcessoriosController } from './acessorios/acessorios.controller';
import { AcessoriosService } from './acessorios/acessorios.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://0.0.0.0:27017/api-eti'),
    AcessoriosModule,
  ],
  controllers: [AppController, VeiculosController, AcessoriosController],
  providers: [AppService, VeiculosService, AcessoriosService],
})
export class AppModule {}
