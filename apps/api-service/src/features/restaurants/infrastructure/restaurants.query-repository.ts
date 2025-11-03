import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Restaurant } from '../domain/restaurant.entity';
import { RestaurantViewDto } from '../api/view-dto/restaurant.view-dto';
import { RestaurantRawDataDto } from './dto/restaurant-raw-data.dto';
import { DomainException } from '@app/core/exсeption-filters';

@Injectable()
export class RestaurantsQueryRepository {
  constructor(@InjectDataSource() private readonly datasource: DataSource) {}
  async getById(id: number): Promise<RestaurantViewDto> {
    const foundRestaurant = (await this.datasource
      .createQueryBuilder()
      .select([
        'r.id as "id"',
        'r.name as "name"',
        'r."max_capacity" as "maxCapacity"',
        'r.created_at as "createdAt"',
        'r.updated_at as "updatedAt"',
      ])
      .from(Restaurant, 'r')
      .where('r.id = :id', { id: id })
      .getRawOne()) as RestaurantRawDataDto;
    if (!foundRestaurant) {
      throw DomainException.notFound('Restaurant', id.toString());
    }
    return RestaurantViewDto.mapToView(foundRestaurant);
  }
}
