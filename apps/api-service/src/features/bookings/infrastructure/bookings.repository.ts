import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Booking } from '../domain/booking.entity';

@Injectable()
export class BookingsRepository {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}
  async create(booking: Booking): Promise<number> {
    const result = await this.dataSource.getRepository(Booking).save(booking);
    return result.id;
  }
}
