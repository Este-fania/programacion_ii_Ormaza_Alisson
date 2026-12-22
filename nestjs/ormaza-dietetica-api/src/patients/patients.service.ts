import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not } from 'typeorm';
import { Patient } from './patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  // CREATE: Crear un paciente.
  async create(dto: CreatePatientDto): Promise<Patient> {
    const existingPatient = await this.patientRepository.findOne({
      where: { email: dto.email },
    });

    if (existingPatient) {
      throw new ConflictException(
        'Ya existe un paciente con ese correo electrónico.',
      );
    }

    const patient = this.patientRepository.create(dto);

    return this.patientRepository.save(patient);
  }

  // READ: Obtener todos los pacientes.
  async findAll(): Promise<Patient[]> {
    return this.patientRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  // READ: Obtener un paciente por su ID.
  async findOne(id: string): Promise<Patient> {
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

  // UPDATE: Actualizar un paciente.
  async update(
    id: string,
    dto: UpdatePatientDto,
  ): Promise<Patient> {
    const patient = await this.findOne(id);

    if (dto.email !== undefined) {
      const existingPatient = await this.patientRepository.findOne({
        where: {
          email: dto.email,
          id: Not(id),
        },
      });

      if (existingPatient) {
        throw new ConflictException(
          'El correo electrónico ya está registrado.',
        );
      }
    }

    Object.assign(patient, dto);

    return this.patientRepository.save(patient);
  }

  // DELETE: Eliminar un paciente.
  async remove(id: string): Promise<void> {
    const patient = await this.findOne(id);

    const patientWithConsultations =
      await this.patientRepository.findOne({
        where: { id },
        relations: { consultations: true },
      });

    if (patientWithConsultations?.consultations.length) {
      throw new ConflictException(
        'No se puede eliminar un paciente que tiene consultas asociadas.',
      );
    }

    await this.patientRepository.remove(patient);
  }
}