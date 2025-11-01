import { Injectable } from '@nestjs/common';
import { CreateRestaurantDto } from '../domain/dto/create-restaurant.dto';

@Injectable()
export class RestaurantsService {
  create(createRestaurantDto: CreateRestaurantDto) {
    return 'This action adds a new restaurant';
  }
}
