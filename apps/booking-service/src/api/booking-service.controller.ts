import { Controller } from '@nestjs/common';
import { BookingServiceService } from '../application/booking-service.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { BookingCreatedEvent } from '../application/dto/booking-created-event.dto';
import { KafkaTopics } from '@app/core/enums';

@Controller()
export class BookingServiceController {
  constructor(private readonly bookingService: BookingServiceService) {}

  @EventPattern(KafkaTopics.BOOKING_CREATED)
  async bookingCreated(@Payload() message: { value: BookingCreatedEvent }) {
    await this.bookingService.handleBookingCreated(message.value);
  }
}
