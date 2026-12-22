import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consultation } from './consultation.entity';
import { Patient } from '../patients/patient.entity';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';

@Injectable()
export class ConsultationsService {
  constructor(
    @InjectRepository(Consultation)
    private readonly consultationRepository: Repository<Consultation>,

    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  // Método auxiliar: Buscar al paciente asociado.
  private async findPatient(id: string): Promise<Patient> {
    const patient = await this.patientRepository.findOne({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException(
        `Paciente con ID ${id} no encontrado.`,
      );
    }

    return patient;
  }

  // CREATE: Crear una consulta dietética.
  async create(
    dto: CreateConsultationDto,
  ): Promise<Consultation> {
    const patient = await this.findPatient(dto.patientId);

    const consultation = this.consultationRepository.create({
      date: dto.date,
      weight: dto.weight.toFixed(2),
      height: dto.height.toFixed(2),
      reason: dto.reason,
      observations: dto.observations ?? '',
      patient,
    });

    return this.consultationRepository.save(consultation);
  }

  // READ: Obtener todas las consultas.
  async findAll(): Promise<Consultation[]> {
    return this.consultationRepository.find({
      order: { date: 'DESC' },
    });
  }

  // READ: Obtener una consulta por su ID.
  async findOne(id: string): Promise<Consultation> {
    const consultation =
      await this.consultationRepository.findOne({
        where: { id },
      });

    if (!consultation) {
      throw new NotFoundException(
        `Consulta con ID ${id} no encontrada.`,
      );
    }

    return consultation;
  }

  // UPDATE: Actualizar una consulta.
  async update(
    id: string,
    dto: UpdateConsultationDto,
  ): Promise<Consultation> {
    const consultation = await this.findOne(id);

    if (dto.patientId !== undefined) {
      consultation.patient =
        await this.findPatient(dto.patientId);
    }

    if (dto.date !== undefined) {
      consultation.date = dto.date;
    }

    if (dto.weight !== undefined) {
      consultation.weight = dto.weight.toFixed(2);
    }

    if (dto.height !== undefined) {
      consultation.height = dto.height.toFixed(2);
    }

    if (dto.reason !== undefined) {
      consultation.reason = dto.reason;
    }

    if (dto.observations !== undefined) {
      consultation.observations = dto.observations;
    }

    return this.consultationRepository.save(consultation);
  }

  // DELETE: Eliminar una consulta.
  async remove(id: string): Promise<void> {
    const consultation = await this.findOne(id);

    await this.consultationRepository.remove(consultation);
  }
}