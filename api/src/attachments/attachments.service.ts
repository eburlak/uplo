import { Inject, Injectable } from '@nestjs/common';
import { NodesService } from '../nodes/nodes.service';
import { STORAGE_TOKEN } from '../storage/storage.token';
import { IStorage } from '../storage/storage.interface';
import { randomUUID } from 'node:crypto';

@Injectable()
export class AttachmentsService {
  constructor(
    private readonly nodesService: NodesService,
    @Inject(STORAGE_TOKEN)
    private readonly storage: IStorage,
  ) {}

  async load(nodeId: string, file: Express.Multer.File) {
    this.nodesService.getNode(nodeId);

    const id = randomUUID();
    await this.storage.upload(id, file.buffer);

    return {
      nodeId,
      id,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    };
  }
}
