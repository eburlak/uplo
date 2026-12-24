import { Injectable, NotFoundException } from '@nestjs/common';
import { IStorage } from './storage.interface';

type TData = Map<string, Buffer>;

@Injectable()
export class MemoryStorageService implements IStorage {
  private readonly data: TData = new Map();

  private find(key: string): Buffer {
    const item = this.data.get(key);

    if (!item) {
      throw new NotFoundException('Node not found');
    }

    return item;
  }

  upload(key: string, buffer: Buffer) {
    this.data.set(key, buffer);

    return Promise.resolve();
  }

  download(key: string) {
    const item = this.find(key);

    return Promise.resolve(item);
  }

  delete(key: string) {
    this.find(key);

    this.data.delete(key);

    return Promise.resolve();
  }
}
