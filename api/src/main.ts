import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { z } from 'zod';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { AllExceptionsFilter } from './common/filters/allExceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter())

  app.enableShutdownHooks();

  const PORT = z.coerce
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(4000)
    .parse(process.env.PORT);

  await app.listen(PORT, '0.0.0.0');
}

bootstrap();
