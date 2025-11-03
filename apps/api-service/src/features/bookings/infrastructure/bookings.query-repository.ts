import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { DomainException } from '@app/core/exсeption-filters';
import { BookingViewDto } from '../api/view-dto/booking.view-dto';
import { Booking } from '../domain/booking.entity';
import { BookingRawDataDto } from './dto/booking-raw-data.dto';

@Injectable()
export class BookingsQueryRepository {
  constructor(@InjectDataSource() private readonly datasource: DataSource) {}
  async getById(id: number): Promise<BookingViewDto> {
    const foundBooking = (await this.datasource
      .createQueryBuilder()
      .select([
        'b.id as "id"',
        'b.restaurant_id as "restaurantId"',
        'b."booking_date_time" as "bookingDateTime"',
        'b.guests_count as "guestsCount"',
        'b.status as "status"',
        'b.created_at as "createdAt"',
        'b.updated_at as "updatedAt"',
      ])
      .from(Booking, 'b')
      .where('b.id = :id', { id: id })
      .getRawOne()) as BookingRawDataDto;
    if (!foundBooking) {
      throw DomainException.notFound('Booking', id.toString());
    }
    return BookingViewDto.mapToView(foundBooking);
  }
}
