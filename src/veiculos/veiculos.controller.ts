import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { VeiculosService } from './veiculos.service';
import type { IVeiculo } from './IVeiculo';

@Controller('veiculos')
export class VeiculosController {
  constructor(private readonly veiculosService: VeiculosService) {}

  @Post()
  async create(@Body() createVeiculoDto: IVeiculo) {
    return await this.veiculosService.create(createVeiculoDto);
  }

  @Get()
  async findAll() {
    return await this.veiculosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.veiculosService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateVeiculo: IVeiculo) {
    return await this.veiculosService.update(id, updateVeiculo);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.veiculosService.delete(id);
  }
}
