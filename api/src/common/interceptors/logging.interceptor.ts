import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, finalize } from 'rxjs';
import type { Request } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const startedAt = performance.now();

    return next.handle().pipe(
      finalize(() => {
        const duration = performance.now() - startedAt;

        console.log(
          request.method,
          request.originalUrl,
          `${duration.toFixed(2)} ms`,
        );
      }),
    );
  }
}