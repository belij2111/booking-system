import { MigrationInterface, QueryRunner } from 'typeorm';

export class Bookings1762115552261 implements MigrationInterface {
  name = 'Bookings1762115552261';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."bookings_status_enum" AS ENUM('created', 'checking-availability', 'confirmed', 'rejected')`,
    );
    await queryRunner.query(`CREATE TABLE "bookings"
                                 (
                                   "created_at"        TIMESTAMP WITH TIME ZONE        NOT NULL DEFAULT now(),
                                   "updated_at"        TIMESTAMP WITH TIME ZONE        NOT NULL DEFAULT now(),
                                   "deleted_at"        TIMESTAMP WITH TIME ZONE,
                                   "id"                SERIAL                          NOT NULL,
                                   "restaurant_id"     integer                         NOT NULL,
                                   "booking_date_time" TIMESTAMP WITH TIME ZONE        NOT NULL,
                                   "guests_count"      integer                         NOT NULL,
                                   "status"            "public"."bookings_status_enum" NOT NULL DEFAULT 'created',
                                   CONSTRAINT "PK_bee6805982cc1e248e94ce94957" PRIMARY KEY ("id")
                                 )`);
    await queryRunner.query(
      `ALTER TABLE "bookings" ADD CONSTRAINT "FK_92afb2242f19277334cbdd39b19" FOREIGN KEY ("restaurant_id") REFERENCES "restaurants"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookings" DROP CONSTRAINT "FK_92afb2242f19277334cbdd39b19"`,
    );
    await queryRunner.query(`DROP TABLE "bookings"`);
    await queryRunner.query(`DROP TYPE "public"."bookings_status_enum"`);
  }
}
