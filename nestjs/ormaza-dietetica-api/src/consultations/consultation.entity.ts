// src/consultations/consultation.entity.ts
import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Patient } from '../patients/patient.entity';

@Entity('consultations')
export class Consultation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'date' })
  date!: string;

  // Peso del paciente en kilogramos.
  @Column({ type: 'decimal', precision: 5, scale: 2 })
  weight!: string;

  // Estatura del paciente en metros.
  @Column({ type: 'decimal', precision: 3, scale: 2 })
  height!: string;

  @Column({ length: 200 })
  reason!: string;

  @Column({ type: 'text', default: '' })
  observations!: string;

  /**
   * Una consulta SIEMPRE pertenece a un paciente.
   * onDelete RESTRICT impide eliminar un paciente
   * mientras tenga consultas asociadas.
   */
  @ManyToOne(() => Patient, (patient) => patient.consultations, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'patient_id' })
  patient!: Patient;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}