import { MigrationInterface, QueryRunner } from 'typeorm';

export class PatientAddress1759343276690 implements MigrationInterface {
  name = 'PatientAddress1759343276690';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "patients" ADD "address" character varying(255)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "patients" DROP COLUMN "address"`);
  }
}
