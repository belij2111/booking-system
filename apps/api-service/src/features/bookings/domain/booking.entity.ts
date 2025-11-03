import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseWithNumberIdEntity } from '@app/core/entities';
import { Restaurant } from '../../restaurants/domain/restaurant.entity';
import { BookingStatus } from '@app/core/enums';
import { CreateBookingDto } from './dto/create-booking.dto';

@Entity()
export class Booking extends BaseWithNumberIdEntity {
  @ManyToOne(() => Restaurant, (r) => r.bookings)
  restaurant: Restaurant;
  @Column({ type: 'integer' })
  public restaurantId: number;

  @Column({ type: 'timestamp with time zone' })
  public bookingDateTime: Date;

  @Column({ type: 'integer' })
  public guestsCount: number;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.CREATED })
  public status: BookingStatus = BookingStatus.CREATED;

  static create(dto: CreateBookingDto) {
    const booking = new this();
    booking.restaurantId = dto.restaurantId;
    booking.bookingDateTime = dto.bookingDateTime;
    booking.guestsCount = dto.guestsCount;
    booking.status = BookingStatus.CREATED;
    return booking;
  }

  update(data: Partial<Booking>) {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }
}
