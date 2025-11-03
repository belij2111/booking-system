import { PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '.';

export abstract class BaseWithNumberIdEntity extends BaseEntity {
  @PrimaryGeneratedColumn()
  public id: number;
}
