import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CreateRestaurantInputDto } from './input-dto/create-restaurant.input-dto';
import { RestaurantViewDto } from './view-dto/restaurant.view-dto';
import { CreateRestaurantCommand } from '../application/use-cases/create-restaurant.use-case';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { GetRestaurantByIdQuery } from '../application/queries/get-event-by-id.query';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiTags,
} from '@nestjs/swagger';

@Controller('restaurants')
@ApiTags('Restaurants')
export class RestaurantsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ description: 'Created' })
  @ApiBadRequestResponse({
    description: 'If the inputModel has incorrect values.',
  })
  async create(
    @Body() createRestaurantInputDto: CreateRestaurantInputDto,
  ): Promise<RestaurantViewDto> {
    const createdRestaurantId: number = await this.commandBus.execute(
      new CreateRestaurantCommand(createRestaurantInputDto),
    );
    return await this.queryBus.execute(
      new GetRestaurantByIdQuery(createdRestaurantId),
    );
  }
}
