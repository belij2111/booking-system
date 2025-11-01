import { DomainExceptionCodes, ExtensionKey } from '../enums';

export class DomainException extends Error {
  constructor(
    public readonly code: DomainExceptionCodes,
    message: string,
    public readonly extensions: { key: string; message: string }[] = [],
  ) {
    super(message);
    this.name = this.constructor.name;
  }

  static notFound(resource: string, id: string) {
    return new DomainException(
      DomainExceptionCodes.NOT_FOUND,
      `${resource} with id ${id} not found`,
    );
  }

  static validationError(
    message: string,
    errors: string[] = [],
  ): DomainException {
    const extension = errors.map((msg) => ({
      key: ExtensionKey.VALIDATION,
      message: msg,
    }));
    return new DomainException(
      DomainExceptionCodes.VALIDATION_ERROR,
      message,
      extension,
    );
  }
}
