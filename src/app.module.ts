import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CarsModule } from './cars/cars.module';
import { PrismaModule } from './prisma/prisma.module';
import { MarcasModule } from './marcas/marcas.module';
import { VacantesModule } from './vacantes/vacantes.module';


@Module({
  imports: [CarsModule, PrismaModule, MarcasModule, VacantesModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
