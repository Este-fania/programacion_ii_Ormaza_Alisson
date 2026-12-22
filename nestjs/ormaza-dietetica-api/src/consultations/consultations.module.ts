// src/consultations/consultations.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultationsService } from './consultations.service';
import { ConsultationsController } from './consultations.controller';
import { Consultation } from './consultation.entity';
import { Patient } from '../patients/patient.entity';

@Module({
  // Dos repositorios: consultas y pacientes.
  imports: [TypeOrmModule.forFeature([Consultation, Patient])],
  controllers: [ConsultationsController],
  providers: [ConsultationsService],
  exports: [ConsultationsService],
})
export class ConsultationsModule {}
