import { service } from './../../node_modules/effect/src/internal/channel';
import { Injectable } from '@nestjs/common';
import { CreateVacanteDto } from './dto/create-vacante.dto';
import { UpdateVacanteDto } from './dto/update-vacante.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class VacantesService {
  
  constructor(
      private servicio: PrismaService
    ){}

  create(createVacanteDto: CreateVacanteDto) {
    return 'This action adds a new vacante';
  }

  findAll() {
    return this.servicio.vacantes.findMany()
  }

  findOne(id: number) {
   return this.servicio.vacantes.findFirst({
      where: {id : id}
    })
  }

  update(id: number, updateVacanteDto: UpdateVacanteDto) {
    return `This action updates a #${id} vacante`;
  }

  remove(id: number) {
    return `This action removes a #${id} vacante`;
  }
}
