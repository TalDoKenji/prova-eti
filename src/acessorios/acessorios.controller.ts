import type { IAcessorio } from './IAcessorio';
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AcessoriosService } from './acessorios.service';

@Controller('acessorios')
export class AcessoriosController {
  constructor(private readonly acessoriosService: AcessoriosService) {}

  @Post()
  async create(@Body() createAcessorioDto: IAcessorio) {
    return await this.acessoriosService.create(createAcessorioDto);
  }

  @Get()
  async findAll() {
    return await this.acessoriosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.acessoriosService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateAcessorioDto: IAcessorio,
  ) {
    return await this.acessoriosService.update(id, updateAcessorioDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.acessoriosService.delete(id);
  }
}
