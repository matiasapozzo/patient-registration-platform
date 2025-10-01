import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import * as path from 'path';

describe('PatientsController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/patients (POST)', () => {
    it('should register a new patient with valid data', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .field('name', 'John Doe')
        .field('email', 'john.doe@example.co')
        .field('phoneNumber', '+1234567890')
        .attach(
          'document',
          path.join(__dirname, 'fixtures', 'test-document.jpeg'),
        )
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.name).toBe('John Doe');
          expect(res.body.email).toBe('john.doe@example.co');
        });
    });

    it('should return 400 for missing required fields', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .field('name', 'John Doe')
        .expect(400);
    });

    it('should return 400 for invalid email format', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .field('name', 'John Doe')
        .field('email', 'invalid-email')
        .field('phoneNumber', '+1234567890')
        .attach(
          'document',
          path.join(__dirname, 'fixtures', 'test-document.jpeg'),
        )
        .expect(400);
    });
  });

  describe('/patients (GET)', () => {
    it('should return array of patients', () => {
      return request(app.getHttpServer())
        .get('/patients')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });
});
