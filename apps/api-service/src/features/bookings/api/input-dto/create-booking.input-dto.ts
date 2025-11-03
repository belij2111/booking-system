import { IsDate, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateBookingInputDto {
  @ApiProperty()
  @IsNumber()
  restaurantId: number;

  @ApiProperty({ example: '2025-01-01T12:00:00.000Z' })
  @Transform(({ value }: { value: unknown }) => {
    if (typeof value !== 'string' && !(value instanceof Date)) {
      throw new Error('Invalid date value');
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      throw new Error('Invalid date');
    }
    return date;
  })
  @IsDate()
  bookingDateTime: Date;

  @ApiProperty()
  @IsNumber()
  guestsCount: number;
}
