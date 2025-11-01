import { DomainExceptionCodes } from '../../enums';

export class ErrorResponseBuilder {
  static build(
    requestUrl: string,
    message: string,
    code: DomainExceptionCodes,
    isProduction: boolean,
    extensions: { key: string; message: string }[] = [],
  ) {
    if (isProduction) {
      return {
        timestamp: new Date().toISOString(),
        path: null,
        message: this.getProductionMessage(code),
        extensions: [],
        code: DomainExceptionCodes.INTERNAL_SERVER_ERROR,
      };
    }

    return {
      timestamp: new Date().toISOString(),
      path: requestUrl,
      message,
      extensions,
      code,
    };
  }

  private static getProductionMessage(code: DomainExceptionCodes): string {
    switch (code) {
      case DomainExceptionCodes.NOT_FOUND:
        return 'Resource not found';
      case DomainExceptionCodes.BAD_REQUEST:
      case DomainExceptionCodes.VALIDATION_ERROR:
        return 'Invalid request';
      default:
        return 'Internal server error';
    }
  }
}
