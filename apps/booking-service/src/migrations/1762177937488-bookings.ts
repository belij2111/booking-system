import { MigrationInterface, QueryRunner } from 'typeorm';

export class Bookings1762177937488 implements MigrationInterface {
  name = 'Bookings1762177937488';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."bookings_status_enum" AS ENUM('created', 'checking-availability', 'confirmed', 'rejected')`,
    );
    await queryRunner.query(
      `CREATE TABLE "bookings" ("id" SERIAL NOT NULL, "restaurant_id" integer NOT NULL, "booking_date_time" TIMESTAMP WITH TIME ZONE NOT NULL, "guests_count" integer NOT NULL, "status" "public"."bookings_status_enum" NOT NULL DEFAULT 'created', CONSTRAINT "PK_bee6805982cc1e248e94ce94957" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "bookings"`);
    await queryRunner.query(`DROP TYPE "public"."bookings_status_enum"`);
  }
}
