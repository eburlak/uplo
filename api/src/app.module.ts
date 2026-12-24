import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { NodesModule } from './nodes/nodes.module';
import { RequestIdMiddleware } from './common/middlewares/requestId.middleware';
import { AttachmentsModule } from './attachments/attachments.module';

@Module({
  imports: [NodesModule, AttachmentsModule],
  controllers: [AppController],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
