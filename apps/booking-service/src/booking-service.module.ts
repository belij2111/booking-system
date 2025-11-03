import { Module } from '@nestjs/common';
import { BookingServiceController } from './api/booking-service.controller';
import { BookingServiceService } from './application/booking-service.service';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { dbOptions } from '../../api-service/src/core/db/db-options';
import { CoreModule } from '@app/core';
import { Booking } from './entities/booking.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { CoreConfig } from '@app/core/config';

@Module({
  imports: [
    CoreModule,
    TypeOrmModule.forRootAsync({
      useFactory: (): TypeOrmModuleOptions => {
        return {
          ...dbOptions,
          autoLoadEntities: true,
        };
      },
    }),
    TypeOrmModule.forFeature([Booking]),
    ClientsModule.registerAsync([
      {
        imports: [CoreModule],
        inject: [CoreConfig],
        name: 'BOOKING_SERVICE_KAFKA',
        useFactory: (coreConfig: CoreConfig) => ({
          transport: Transport.KAFKA,
          options: {
            client: {
              brokers: coreConfig.KAFKA_BROKERS,
              clientId: 'api-service',
            },
            consumer: {
              groupId: 'api-service-consumer',
            },
          },
        }),
      },
    ]),
  ],
  controllers: [BookingServiceController],
  providers: [BookingServiceService],
})
export class BookingServiceModule {}
