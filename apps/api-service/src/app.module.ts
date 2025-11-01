import { Module } from '@nestjs/common';
import { CoreModule } from '@app/core';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { dbOptions } from './core/db/db-options';
import { RestaurantsController } from './features/restaurants/api/restaurants.controller';
import { RestaurantsService } from './features/restaurants/application/restaurants.service';

const controllers = [RestaurantsController];
const useCases = [];
const queries = [];
const repositories = [];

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
  ],
  controllers: [...controllers],
  providers: [...useCases, ...queries, ...repositories, RestaurantsService],
})
export class AppModule {}
