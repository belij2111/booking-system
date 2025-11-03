import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateRestaurantDto } from '../../domain/dto/create-restaurant.dto';
import { RestaurantsRepository } from '../../infrastructure/restaurants.repository';
import { Restaurant } from '../../domain/restaurant.entity';

export class CreateRestaurantCommand {
  constructor(public createRestaurantDto: CreateRestaurantDto) {}
}

@CommandHandler(CreateRestaurantCommand)
export class CreateRestaurantUseCase
  implements ICommandHandler<CreateRestaurantCommand, number>
{
  constructor(public readonly restaurantsRepository: RestaurantsRepository) {}
  async execute(command: CreateRestaurantCommand): Promise<number> {
    const restaurant = Restaurant.create(command.createRestaurantDto);
    return await this.restaurantsRepository.create(restaurant);
  }
}
