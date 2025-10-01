import {
  Injectable,
  ConflictException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class PatientsService {
  private readonly logger = new Logger(PatientsService.name);

  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
    private readonly notificationsService: NotificationsService,
  ) {}

  async create(
    createPatientDto: CreatePatientDto,
    documentFile?: Express.Multer.File,
  ): Promise<Patient> {
    // Check if email already exists
    const existingPatient = await this.patientRepository.findOne({
      where: { email: createPatientDto.email },
    });

    if (existingPatient) {
      throw new ConflictException('Email already registered');
    }

    // Create patient entity
    const patient = this.patientRepository.create({
      ...createPatientDto,
      documentPath: documentFile?.path,
    });

    // Save to database
    const savedPatient = await this.patientRepository.save(patient);

    this.logger.log(`Patient registered: ${savedPatient.id}`);

    // Send confirmation email asynchronously
    this.notificationsService.sendRegistrationConfirmation(savedPatient);

    return savedPatient;
  }

  async findAll(): Promise<Patient[]> {
    return this.patientRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Patient> {
    const patient = await this.patientRepository.findOne({ where: { id } });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return patient;
  }
}
