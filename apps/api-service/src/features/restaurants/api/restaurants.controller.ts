import { Controller, Post, Body } from '@nestjs/common';
import { RestaurantsService } from '../application/restaurants.service';
import { CreateRestaurantDto } from '../domain/dto/create-restaurant.dto';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Post()
  create(@Body() createRestaurantDto: CreateRestaurantDto) {
    return this.restaurantsService.create(createRestaurantDto);
  }
}
