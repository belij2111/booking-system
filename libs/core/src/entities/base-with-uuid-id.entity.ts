import { PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '.';

export abstract class BaseWithUuidIdEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;
}
