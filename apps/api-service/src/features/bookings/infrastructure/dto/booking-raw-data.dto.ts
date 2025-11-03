import { BookingStatus } from '@app/core/enums';

export class BookingRawDataDto {
  id: number;
  restaurantId: number;
  bookingDateTime: Date;
  guestsCount: number;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
}
