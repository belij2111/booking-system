import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { DomainException } from './domain-exception';
import { DomainExceptionCodes } from '../enums';
import { Request, Response } from 'express';
import { CoreConfig } from '../config';
import { Environments } from '../enums';
import { ErrorResponseBuilder } from './utils/error-responce-builder.util';

@Catch(DomainException)
export class DomainHttpExceptionFilter implements ExceptionFilter {
  constructor(private readonly coreConfig: CoreConfig) {}
  catch(exception: DomainException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status = this.mapToHttpStatus(exception.code);
    const responseBody = this.buildResponseBody(exception, request.url);

    response.status(status).json(responseBody);
  }

  private mapToHttpStatus(code: DomainExceptionCodes): number {
    switch (code) {
      case DomainExceptionCodes.BAD_REQUEST:
      case DomainExceptionCodes.VALIDATION_ERROR:
        return HttpStatus.BAD_REQUEST;
      case DomainExceptionCodes.NOT_FOUND:
        return HttpStatus.NOT_FOUND;
      case DomainExceptionCodes.INTERNAL_SERVER_ERROR:
      default:
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
  }

  private buildResponseBody(exception: DomainException, requestUrl: string) {
    const isProduction = this.coreConfig.ENV === Environments.PRODUCTION;

    return ErrorResponseBuilder.build(
      requestUrl,
      exception.message,
      exception.code,
      isProduction,
      exception.extensions,
    );
  }
}
