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

const controllers = [RestaurantsController, BookingsController];
const useCases = [CreateRestaurantUseCase];
const queries = [GetRestaurantByIdQueryHandler];
const repositories = [RestaurantsRepository, RestaurantsQueryRepository];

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
  ],
  controllers: [...controllers],
  providers: [...useCases, ...queries, ...repositories],
})
export class AppModule {}
