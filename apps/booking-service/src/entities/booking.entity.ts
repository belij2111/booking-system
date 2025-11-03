import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BookingStatus } from '@app/core/enums';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  restaurantId: number;

  @Column({ type: 'timestamp with time zone' })
  bookingDateTime: Date;

  @Column()
  guestsCount: number;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.CREATED })
  status: BookingStatus;
}
