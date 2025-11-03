import { Injectable } from '@nestjs/common';
import { BookingsRepository } from '../../infrastructure/bookings.repository';
import { EventPattern, Payload } from '@nestjs/microservices';
import { BookingStatus, KafkaTopics } from '@app/core/enums';

@Injectable()
export class BookingStatusUpdateHandler {
  constructor(private readonly bookingsRepository: BookingsRepository) {}

  @EventPattern(KafkaTopics.BOOKING_STATUS_UPDATED)
  async handleBookingStatusUpdated(
    @Payload() data: { bookingId: number; status: BookingStatus },
  ) {
    await this.bookingsRepository.updateStatus(data.bookingId, data.status);
  }
}
