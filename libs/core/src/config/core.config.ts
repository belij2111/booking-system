import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { configValidationUtility } from './config-validation.utility';
import { IsEnum, IsNumber, IsString } from 'class-validator';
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

  @IsString({
    message: 'Set Env variable GLOBAL_PREFIX, dangerous for security!',
  })
  GLOBAL_PREFIX: string;

  constructor(private configService: ConfigService) {
    this.ENV = this.configService.getOrThrow('NODE_ENV');
    this.PORT = Number(this.configService.getOrThrow('PORT'));
    this.GLOBAL_PREFIX = this.configService.getOrThrow('GLOBAL_PREFIX');

    configValidationUtility.validateConfig(this);
  }
}
