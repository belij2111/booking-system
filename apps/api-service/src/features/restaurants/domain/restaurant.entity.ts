import { Column, Entity } from 'typeorm';
import { BaseWithNumberIdEntity } from '@app/core/entities';

const MAX_CAPACITY = 50;

@Entity()
export class Restaurant extends BaseWithNumberIdEntity {
  @Column({ type: 'varchar', unique: true, collation: 'C' })
  name: string;

  @Column({ type: 'varchar', unique: true, collation: 'C' })
  address: string;

  @Column({ type: 'integer', default: MAX_CAPACITY })
  maxCapacity: number = MAX_CAPACITY;
}
