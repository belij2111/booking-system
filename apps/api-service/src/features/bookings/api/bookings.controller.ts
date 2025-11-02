import { Controller, Post, Body } from '@nestjs/common';
import { CreateBookingDto } from '../domain/dto/create-booking.dto';

@Controller('bookings')
export class BookingsController {
  @Post()
  create(@Body() createBookingDto: CreateBookingDto) {}
}
