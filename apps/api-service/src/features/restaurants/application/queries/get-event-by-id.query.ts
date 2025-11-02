import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { RestaurantViewDto } from '../../api/view-dto/restaurant.view-dto';
import { RestaurantsQueryRepository } from '../../infrastructure/restaurants.query-repository';

export class GetRestaurantByIdQuery {
  constructor(public id: number) {}
}
@QueryHandler(GetRestaurantByIdQuery)
export class GetRestaurantByIdQueryHandler
  implements IQueryHandler<GetRestaurantByIdQuery, RestaurantViewDto>
{
  constructor(
    private readonly restaurantsQueryRepository: RestaurantsQueryRepository,
  ) {}
  async execute(query: GetRestaurantByIdQuery): Promise<RestaurantViewDto> {
    return await this.restaurantsQueryRepository.getById(query.id);
  }
}
