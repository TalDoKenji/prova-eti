import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { VeiculosModule } from './veiculos/veiculos.module';
import { AcessoriosModule } from './acessorios/acessorios.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://0.0.0.0:27017/api-eti', {}),
    VeiculosModule,
    AcessoriosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
