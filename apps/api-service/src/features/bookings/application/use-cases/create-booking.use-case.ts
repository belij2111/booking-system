import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateBookingDto } from '../../domain/dto/create-booking.dto';
import { Booking } from '../../domain/booking.entity';
import { BookingsRepository } from '../../infrastructure/bookings.repository';

export class CreateBookingCommand {
  constructor(public createBookingDto: CreateBookingDto) {}
}

@CommandHandler(CreateBookingCommand)
export class CreateBookingUseCase
  implements ICommandHandler<CreateBookingCommand, number>
{
  constructor(public readonly bookingsRepository: BookingsRepository) {}
  async execute(command: CreateBookingCommand): Promise<number> {
    const restaurant = Booking.create(command.createBookingDto);
    return await this.bookingsRepository.create(restaurant);
  }
}
