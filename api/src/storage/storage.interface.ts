export interface IStorage {
  upload(key: string, buffer: Buffer): Promise<void>;
  download(key: string): Promise<Buffer>;
  delete(key: string): Promise<void>;
}