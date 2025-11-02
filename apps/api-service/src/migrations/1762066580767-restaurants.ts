import { MigrationInterface, QueryRunner } from 'typeorm';

export class Restaurants1762066580767 implements MigrationInterface {
  name = 'Restaurants1762066580767';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE "restaurants"
                                 (
                                   "created_at"   TIMESTAMP WITH TIME ZONE      NOT NULL DEFAULT now(),
                                   "updated_at"   TIMESTAMP WITH TIME ZONE      NOT NULL DEFAULT now(),
                                   "deleted_at"   TIMESTAMP WITH TIME ZONE,
                                   "id"           SERIAL                        NOT NULL,
                                   "name"         character varying COLLATE "C" NOT NULL,
                                   "address"      character varying COLLATE "C" NOT NULL,
                                   "max_capacity" integer                       NOT NULL DEFAULT '50',
                                   CONSTRAINT "UQ_dfeffbef9c31936dbac54733daa" UNIQUE ("name"),
                                   CONSTRAINT "UQ_ac031e041746dcf9d1bd6f97659" UNIQUE ("address"),
                                   CONSTRAINT "PK_e2133a72eb1cc8f588f7b503e68" PRIMARY KEY ("id")
                                 )`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "restaurants"`);
  }
}
