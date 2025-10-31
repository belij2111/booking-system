import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { DomainExceptionCodes } from '../enums';
import { CoreConfig } from '../config';
import { Environments } from '../enums';
import { ErrorResponseBuilder } from './utils/error-responce-builder.util';

@Catch()
export class AllHttpExceptionsFilter implements ExceptionFilter {
  constructor(private readonly coreConfig: CoreConfig) {}
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      const message = this.getSimpleMessage(exceptionResponse);
      const code = this.mapHttpStatusToCode(status);

      const responseBody = this.buildResponseBody(request.url, message, code);
      response.status(status).json(responseBody);
      return;
    }

    const responseBody = this.buildResponseBody(
      request.url,
      'Internal server error',
      DomainExceptionCodes.INTERNAL_SERVER_ERROR,
    );
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(responseBody);
  }

  private getSimpleMessage(exceptionResponse: any): string {
    if (typeof exceptionResponse === 'string') {
      return exceptionResponse;
    }

    if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'message' in exceptionResponse
    ) {
      const message = (exceptionResponse as { message: unknown }).message;

      if (Array.isArray(message)) {
        return message[0] as string;
      }

      if (typeof message === 'string') {
        return message;
      }
    }

    return 'Error occurred';
  }

  private mapHttpStatusToCode(httpStatus: number): DomainExceptionCodes {
    switch (httpStatus) {
      case 400:
        return DomainExceptionCodes.BAD_REQUEST;
      case 404:
        return DomainExceptionCodes.NOT_FOUND;
      default:
        return DomainExceptionCodes.INTERNAL_SERVER_ERROR;
    }
  }

  private buildResponseBody(
    requestUrl: string,
    message: string,
    code: DomainExceptionCodes,
  ) {
    const isProduction = this.coreConfig.ENV === Environments.PRODUCTION;
    return ErrorResponseBuilder.build(requestUrl, message, code, isProduction);
  }
}
