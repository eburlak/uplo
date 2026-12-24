import { Module } from '@nestjs/common';
import { STORAGE_TOKEN } from './storage.token';
import { MemoryStorageService } from './memoryStorage.service';

@Module({
  providers: [
    {
      provide: STORAGE_TOKEN,
      useClass: MemoryStorageService,
    },
  ],
  exports: [STORAGE_TOKEN],
})
export class StorageModule {}
