import { Column, Entity, OneToMany } from 'typeorm';
import { BaseWithNumberIdEntity } from '@app/core/entities';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { Booking } from '../../bookings/domain/booking.entity';

const MAX_CAPACITY = 50;

@Entity()
export class Restaurant extends BaseWithNumberIdEntity {
  @Column({ type: 'varchar', unique: true, collation: 'C' })
  public name: string;

  @Column({ type: 'varchar', unique: true, collation: 'C' })
  public address: string;

  @Column({ type: 'integer', default: MAX_CAPACITY })
  public maxCapacity: number = MAX_CAPACITY;

  @OneToMany(() => Booking, (b) => b.restaurant, { cascade: true })
  public bookings: Booking[];

  static create(dto: CreateRestaurantDto) {
    const restaurant = new this();
    restaurant.name = dto.name;
    restaurant.address = dto.address;
    restaurant.maxCapacity = dto.maxCapacity;
    return restaurant;
  }

  update(data: Partial<Restaurant>) {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }
}
