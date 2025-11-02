import { RestaurantRawDataDto } from '../../infrastructure/dto/restaurant-raw-data.dto';

export class RestaurantViewDto {
  id: string;
  name: string;
  maxCapacity: string;
  createdAt: string;
  updatedAt: string | null;

  static mapToView(dto: RestaurantRawDataDto): RestaurantViewDto {
    const result = new RestaurantViewDto();
    result.id = dto.id.toString();
    result.name = dto.name;
    result.maxCapacity = dto.maxCapacity.toString();
    result.createdAt = dto.createdAt.toISOString();
    result.updatedAt = dto.updatedAt ? dto.updatedAt.toISOString() : null;
    return result;
  }
}
