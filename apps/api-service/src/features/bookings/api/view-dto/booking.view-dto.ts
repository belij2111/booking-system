import { BookingStatus } from '@app/core/enums';
import { BookingRawDataDto } from '../../infrastructure/dto/booking-raw-data.dto';

export class BookingViewDto {
  id: string;
  restaurantId: string;
  bookingDateTime: string;
  guestsCount: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string | null;

  static mapToView(dto: BookingRawDataDto): BookingViewDto {
    const result = new BookingViewDto();
    result.id = dto.id.toString();
    result.restaurantId = dto.restaurantId.toString();
    result.bookingDateTime = dto.bookingDateTime.toISOString();
    result.guestsCount = dto.guestsCount.toString();
    result.status = dto.status;
    result.createdAt = dto.createdAt.toISOString();
    result.updatedAt = dto.updatedAt ? dto.updatedAt.toISOString() : null;
    return result;
  }
}
