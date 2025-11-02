import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Restaurant } from '../domain/restaurant.entity';

@Injectable()
export class RestaurantsRepository {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}
  async create(restaurant: Restaurant): Promise<number> {
    const result = await this.dataSource
      .getRepository(Restaurant)
      .save(restaurant);
    return result.id;
  }
}
