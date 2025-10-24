import { Module, Global } from '@nestjs/common';
import { PhotoStorageService } from './photo.service';

@Global()
@Module({
    providers: [PhotoStorageService],
    exports: [PhotoStorageService],
})
export class PhotoStorageModule { }