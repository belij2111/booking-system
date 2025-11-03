import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateBookingDto } from '../../domain/dto/create-booking.dto';
import { Booking } from '../../domain/booking.entity';
import { BookingsRepository } from '../../infrastructure/bookings.repository';
import { ClientKafka } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { KafkaTopics } from '@app/core/enums';
import { firstValueFrom } from 'rxjs';

export class CreateBookingCommand {
  constructor(public createBookingDto: CreateBookingDto) {}
}

@CommandHandler(CreateBookingCommand)
export class CreateBookingUseCase
  implements ICommandHandler<CreateBookingCommand, number>
{
  constructor(
    public readonly bookingsRepository: BookingsRepository,
    @Inject('BOOKING_SERVICE_KAFKA')
    private readonly kafkaClient: ClientKafka,
  ) {}
  async execute(command: CreateBookingCommand): Promise<number> {
    const booking = Booking.create(command.createBookingDto);
    const bookingId = await this.bookingsRepository.create(booking);

    const eventPayload = {
      bookingId,
      restaurantId: booking.restaurantId,
      bookingDateTime: booking.bookingDateTime.toISOString(),
      guestsCount: booking.guestsCount,
      status: booking.status,
    };
    await this.kafkaClient.connect();
    await firstValueFrom(
      this.kafkaClient.emit(KafkaTopics.BOOKING_CREATED, eventPayload),
    );
    return bookingId;
  }
}
