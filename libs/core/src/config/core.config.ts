import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { configValidationUtility } from './config-validation.utility';
import { IsEnum, IsNumber } from 'class-validator';
import { Environments } from '../enums';

@Injectable()
export class CoreConfig {
  @IsEnum(Environments, {
    message:
      'Set correct NODE_ENV value, available values: ' +
      configValidationUtility.getEnumValues(Environments).join(', '),
  })
  ENV: Environments;

  @IsNumber({}, { message: 'Set Env variable PORT, example: 3000' })
  PORT: number;

  constructor(private configService: ConfigService) {
    this.ENV = this.configService.getOrThrow('NODE_ENV');
    this.PORT = Number(this.configService.getOrThrow('PORT'));

    configValidationUtility.validateConfig(this);
  }
}
