import { BookingStatus } from '@app/core/enums';

export class BookingCreatedEvent {
  bookingId: number;
  restaurantId: number;
  bookingDateTime: string;
  guestsCount: number;
  status: BookingStatus;
}
