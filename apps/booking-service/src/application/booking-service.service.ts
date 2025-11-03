import { Inject, Injectable } from '@nestjs/common';
import { BookingStatus, KafkaTopics } from '@app/core/enums';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { BookingCreatedEvent } from './dto/booking-created-event.dto';
import { Booking } from '../entities/booking.entity';
import { ClientKafka } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BookingServiceService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @Inject('BOOKING_SERVICE_KAFKA') private readonly kafkaClient: ClientKafka,
  ) {}

  async handleBookingCreated(event: BookingCreatedEvent) {
    const bookingRepository = this.dataSource.getRepository(Booking);

    await bookingRepository.update(event.bookingId, {
      status: BookingStatus.CHECKING_AVAILABILITY,
    });

    const bookingsAtTime = await bookingRepository
      .createQueryBuilder('b')
      .where('b.restaurant_id = :restaurantId', {
        restaurantId: event.restaurantId,
      })
      .andWhere('b.booking_date_time = :bookingDateTime', {
        bookingDateTime: new Date(event.bookingDateTime),
      })
      .andWhere('b.status = :status', { status: BookingStatus.CONFIRMED })
      .getCount();

    const newStatus =
      bookingsAtTime === 0 ? BookingStatus.CONFIRMED : BookingStatus.REJECTED;

    await bookingRepository.update(event.bookingId, { status: newStatus });

    const eventPayload = {
      bookingId: event.bookingId,
      status: newStatus,
    };
    await this.kafkaClient.connect();
    await firstValueFrom(
      this.kafkaClient.emit(KafkaTopics.BOOKING_STATUS_UPDATED, eventPayload),
    );
  }
}
