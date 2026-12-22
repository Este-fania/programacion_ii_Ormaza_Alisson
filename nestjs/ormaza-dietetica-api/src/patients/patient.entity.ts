// src/patients/patient.entity.ts
import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Consultation } from '../consultations/consultation.entity';

@Entity('patients')
export class Patient {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 80 })
  name!: string;

  @Column({ length: 80 })
  lastName!: string;

  @Column({ unique: true, length: 150 })
  email!: string;

  @Column({ length: 20 })
  phone!: string;

  @Column({ type: 'date' })
  birthDate!: string;

  @Column({ default: true })
  isActive!: boolean;

  /**
   * Un paciente puede tener varias consultas dietéticas.
   * La clave foránea vive en consultations.patient_id.
   */
  @OneToMany(() => Consultation, (consultation) => consultation.patient)
  consultations!: Consultation[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}