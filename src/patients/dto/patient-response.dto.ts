import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { Patient } from '../entities/patient.entity';

export class PatientResponseDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  address: string;

  @ApiProperty()
  @Expose()
  phoneNumber: string;

  @ApiProperty()
  @Expose()
  documentPath: string;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  constructor(partial: Partial<Patient>) {
    Object.assign(this, partial);
  }
}
