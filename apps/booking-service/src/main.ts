import { NestFactory } from '@nestjs/core';
import { BookingServiceModule } from './booking-service.module';
import { CoreConfig } from '@app/core/config';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(BookingServiceModule);
  const coreConfig = app.get<CoreConfig>(CoreConfig);
  const microservice = app.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: [coreConfig.KAFKA_BROKERS],
        clientId: 'booking-service',
      },
      consumer: {
        groupId: 'booking-service-consumer',
      },
    },
  });

  await microservice.listen();
  console.log('📡 Booking Service listening for Kafka events...');
}
bootstrap();
