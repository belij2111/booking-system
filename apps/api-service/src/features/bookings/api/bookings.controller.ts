import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateBookingInputDto } from './input-dto/create-booking.input-dto';
import { BookingViewDto } from './view-dto/booking.view-dto';
import { CreateBookingCommand } from '../application/use-cases/create-booking.use-case';
import { GetBookingByIdQuery } from '../application/queries/get-booking-by-id.query';

@Controller('bookings')
@ApiTags('Bookings')
export class BookingsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ description: 'Created' })
  @ApiBadRequestResponse({
    description: 'If the inputModel has incorrect values.',
  })
  async create(
    @Body() createBookingInputDto: CreateBookingInputDto,
  ): Promise<BookingViewDto> {
    const createBookingId: number = await this.commandBus.execute(
      new CreateBookingCommand(createBookingInputDto),
    );
    return await this.queryBus.execute(
      new GetBookingByIdQuery(createBookingId),
    );
  }
}
