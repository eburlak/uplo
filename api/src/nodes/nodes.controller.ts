import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { NodesService } from './nodes.service';
import {
  createNodeSchema,
  TCreateNode,
  TUpdateNode,
  updateNodeSchema,
} from './nodes.schema';
import { ZodValidationPipe } from '../common/pipes/zodValidation.pipe';
import { AuthGuard } from '../common/guards/auth.guard';

@UseGuards(AuthGuard)
@Controller('nodes')
export class NodesController {
  constructor(private readonly nodesService: NodesService) {}

  @Get()
  getNodes() {
    return this.nodesService.getNodes();
  }

  @Get(':id')
  getNode(@Param('id', ParseUUIDPipe) id: string) {
    return this.nodesService.getNode(id);
  }

  @Post()
  createNode(@Body(new ZodValidationPipe(createNodeSchema)) body: TCreateNode) {
    return this.nodesService.createNode(body);
  }

  @Patch(':id')
  updateNode(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new ZodValidationPipe(updateNodeSchema)) body: TUpdateNode,
  ) {
    return this.nodesService.updateNode(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteNode(@Param('id', ParseUUIDPipe) id: string): void {
    this.nodesService.deleteNode(id);
  }
}
