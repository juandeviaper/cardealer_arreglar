import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  create(@Body() createCarDto: CreateCarDto) {
   return `evelin yusleidry  `
  }

  @Get()
  findAll() {
    return "aqui se compra";
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `aqui se va consultar el carro cuyo id es ${id}`
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCarDto: UpdateCarDto) {
    return `aqui se va actuaizar el carro cuyo id:${id}`
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.carsService.remove(+id);
  }
}
