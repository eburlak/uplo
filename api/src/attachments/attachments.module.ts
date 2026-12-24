import { Module } from '@nestjs/common';
import { AttachmentsController } from './attachments.controller';
import { AttachmentsService } from './attachments.service';
import { NodesModule } from '../nodes/nodes.module';
import { StorageModule } from '../storage/storage.module';

@Module({
  imports: [NodesModule, StorageModule],
  providers: [AttachmentsService],
  controllers: [AttachmentsController],
})
export class AttachmentsModule {}
