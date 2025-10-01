import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { PatientResponseDto } from './dto/patient-response.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('patients')
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('document', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `document-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  @ApiOperation({ summary: 'Register a new patient' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name', 'email', 'phoneNumber', 'document'],
      properties: {
        name: {
          type: 'string',
          description: 'Patient full name',
          example: 'John Doe',
        },
        email: {
          type: 'string',
          format: 'email',
          description: 'Patient email address',
          example: 'john.doe@example.com',
        },
        address: {
          type: 'string',
          description: 'Patient address',
          example: '123 Main St, Anytown, USA',
        },
        phoneNumber: {
          type: 'string',
          description: 'Patient phone number in E.164 format',
          example: '+1234567890',
        },
        document: {
          type: 'string',
          format: 'binary',
          description: 'Patient document photo (jpg, jpeg, png, pdf - max 5MB)',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Patient successfully registered',
    type: PatientResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Email already registered',
  })
  async create(
    @Body() createPatientDto: CreatePatientDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5MB
        ],
        fileIsRequired: true,
      }),
    )
    file: Express.Multer.File,
  ): Promise<PatientResponseDto> {
    const patient = await this.patientsService.create(createPatientDto, file);
    return new PatientResponseDto(patient);
  }

  @Get()
  @ApiOperation({ summary: 'Get all patients' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all patients',
    type: [PatientResponseDto],
  })
  async findAll(): Promise<PatientResponseDto[]> {
    const patients = await this.patientsService.findAll();
    return patients.map((patient) => new PatientResponseDto(patient));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get patient by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Patient details',
    type: PatientResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Patient not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid UUID format',
  })
  async findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<PatientResponseDto> {
    const patient = await this.patientsService.findOne(id);
    return new PatientResponseDto(patient);
  }
}
