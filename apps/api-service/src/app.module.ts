import { Module } from '@nestjs/common';
import { CoreModule } from '@app/core';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { dbOptions } from './core/db/db-options';
import { RestaurantsController } from './features/restaurants/api/restaurants.controller';
import { Restaurant } from './features/restaurants/domain/restaurant.entity';
import { CqrsModule } from '@nestjs/cqrs';
import { CreateRestaurantUseCase } from './features/restaurants/application/use-cases/create-restaurant.use-case';
import { GetRestaurantByIdQueryHandler } from './features/restaurants/application/queries/get-event-by-id.query';
import { RestaurantsRepository } from './features/restaurants/infrastructure/restaurants.repository';
import { RestaurantsQueryRepository } from './features/restaurants/infrastructure/restaurants.query-repository';
import { BookingsController } from './features/bookings/api/bookings.controller';
import { Booking } from './features/bookings/domain/booking.entity';
import { CreateBookingUseCase } from './features/bookings/application/use-cases/create-booking.use-case';
import { GetBookingByIdQueryHandler } from './features/bookings/application/queries/get-booking-by-id.query';
import { BookingsRepository } from './features/bookings/infrastructure/bookings.repository';
import { BookingsQueryRepository } from './features/bookings/infrastructure/bookings.query-repository';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { CoreConfig } from '@app/core/config';
import { BookingStatusUpdateHandler } from './features/bookings/application/handlers/booking-status-update.handler';

const controllers = [RestaurantsController, BookingsController];
const useCases = [CreateRestaurantUseCase, CreateBookingUseCase];
const queries = [GetRestaurantByIdQueryHandler, GetBookingByIdQueryHandler];
const handlers = [BookingStatusUpdateHandler];
const repositories = [
  RestaurantsRepository,
  RestaurantsQueryRepository,
  BookingsRepository,
  BookingsQueryRepository,
];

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
    TypeOrmModule.forFeature([Restaurant, Booking]),
    CqrsModule,
    ClientsModule.registerAsync([
      {
        imports: [CoreModule],
        inject: [CoreConfig],
        name: 'BOOKING_SERVICE_KAFKA',
        useFactory: (coreConfig: CoreConfig) => ({
          transport: Transport.KAFKA,
          options: {
            client: {
              brokers: [coreConfig.KAFKA_BROKERS],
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
  controllers: [...controllers],
  providers: [...useCases, ...queries, ...handlers, ...repositories],
})
export class AppModule {}
