import { CoreConfig } from '../config';
import { INestApplication } from '@nestjs/common';
import {
  AllHttpExceptionsFilter,
  DomainHttpExceptionFilter,
} from '../exсeption-filters';

export function exceptionFilterSetup(
  app: INestApplication,
  config: CoreConfig,
) {
  app.useGlobalFilters(
    new AllHttpExceptionsFilter(config),
    new DomainHttpExceptionFilter(config),
  );
}
