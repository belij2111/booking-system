import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { BookingViewDto } from '../../api/view-dto/booking.view-dto';
import { BookingsQueryRepository } from '../../infrastructure/bookings.query-repository';

export class GetBookingByIdQuery {
  constructor(public id: number) {}
}
@QueryHandler(GetBookingByIdQuery)
export class GetBookingByIdQueryHandler
  implements IQueryHandler<GetBookingByIdQuery, BookingViewDto>
{
  constructor(
    private readonly bookingsQueryRepository: BookingsQueryRepository,
  ) {}
  async execute(query: GetBookingByIdQuery): Promise<BookingViewDto> {
    return await this.bookingsQueryRepository.getById(query.id);
  }
}
