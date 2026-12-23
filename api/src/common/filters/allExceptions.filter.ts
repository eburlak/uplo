import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private getError(exception: HttpException) {
    const body = exception.getResponse();

    if (typeof body === 'object' && 'message' in body) {
      if (Array.isArray(body.message)) {
        return {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: body.message,
        };
      }

      if (typeof body.message === 'string') {
        return {
          code: HttpStatus[exception.getStatus()],
          message: body.message,
          details: [],
        };
      }
    }

    return {
      code: HttpStatus[exception.getStatus()],
      message: exception.message,
      details: [],
    };
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    if (!(exception instanceof HttpException) || statusCode >= 500) {
      return response.status(statusCode).json({
        statusCode,
        code: HttpStatus[statusCode],
        message: 'Internal server error',
        details: [],
      });
    }

    response.status(statusCode).json({
      statusCode,
      ...this.getError(exception),
    });
  }
}
