import {
  Controller,
  Param,
  Post,
  ParseUUIDPipe,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
} from '@nestjs/common';
import { AttachmentsService } from './attachments.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';

@UseGuards(AuthGuard)
@Controller('nodes')
export class AttachmentsController {
  constructor(private readonly attachmentsService: AttachmentsService) {}

  @Post(':id/attachments')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 1024 * 1024,
      },
    }),
  )
  loadAttachment(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile(new ParseFilePipe()) file: Express.Multer.File,
  ) {
    return this.attachmentsService.load(id, file);
  }
}
