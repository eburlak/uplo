import {
  BeforeApplicationShutdown,
  Injectable,
  NotFoundException,
  OnApplicationBootstrap,
  OnApplicationShutdown,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { TCreateNode, TNode, TUpdateNode } from './nodes.schema';
import { randomUUID } from 'node:crypto';

@Injectable()
export class NodesService
  implements
    OnModuleInit,
    OnModuleDestroy,
    OnApplicationBootstrap,
    BeforeApplicationShutdown,
    OnApplicationShutdown
{
  onModuleInit() {
    console.log('OnModuleInit');
  }
  onModuleDestroy() {
    console.log('OnModuleDestroy');
  }
  beforeApplicationShutdown() {
    console.log('BeforeApplicationShutdown');
  }
  onApplicationBootstrap() {
    console.log('OnApplicationBootstrap');
  }
  onApplicationShutdown(signal?: string) {
    console.log('OnApplicationShutdown', signal);
  }

  private readonly nodes: TNode[] = [];

  getNodes(): TNode[] {
    return this.nodes;
  }

  private getNodeIndex(id: string): number {
    const index = this.nodes.findIndex((node) => node.id === id);

    if (index < 0) {
      throw new NotFoundException('Node not found');
    }

    return index;
  }

  getNode(id: string): TNode {
    const index = this.getNodeIndex(id);

    return this.nodes[index];
  }

  createNode(entry: TCreateNode): TNode {
    const preparedNode = {
      ...entry,
      id: randomUUID(),
    };

    this.nodes.push(preparedNode);

    return preparedNode;
  }

  updateNode(id: string, entry: TUpdateNode): TNode {
    const index = this.getNodeIndex(id);

    const { content, ...fields } = entry;

    const nextNode = {
      ...this.nodes[index],
      ...fields,
    };

    if (content === null) {
      delete nextNode.content;
    } else if (content !== undefined) {
      nextNode.content = content;
    }

    this.nodes[index] = nextNode;

    return nextNode;
  }

  deleteNode(id: string) {
    const index = this.getNodeIndex(id);

    this.nodes.splice(index, 1);
  }
}
