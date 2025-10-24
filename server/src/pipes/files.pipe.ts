import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

@Injectable()
export class FilesValidationPipe implements PipeTransform {
    constructor(
        private minCount: number = 4,
        private maxCount: number = 5,
        private optional: boolean = false
    ) { }

    transform(files: Express.Multer.File[] | { [fieldname: string]: Express.Multer.File[] }) {

        let fileArray: Express.Multer.File[];

        if (Array.isArray(files)) {
            fileArray = files;
        } else if (files && files['images']) {
            fileArray = files['images'];
        } else {
            fileArray = [];
        }

        // Если optional=true и файлов нет - пропускаем без валидации
        if (this.optional && (!fileArray || fileArray.length === 0)) {
            return fileArray;
        }

        this.validateFileCount(fileArray);
        this.validateFileTypes(fileArray);

        return fileArray;
    }

    private validateFileCount(files: Express.Multer.File[]) {
        if (!files || files.length === 0) {
            throw new BadRequestException('No files uploaded');
        }

        if (files.length < this.minCount) {
            throw new BadRequestException(
                `Too few files. Minimum ${this.minCount} images required, but got ${files.length}`
            );
        }

        if (files.length > this.maxCount) {
            throw new BadRequestException(
                `Too many files. Maximum ${this.maxCount} images allowed, but got ${files.length}`
            );
        }
    }

    private validateFileTypes(files: Express.Multer.File[]) {
        const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

        files.forEach((file, index) => {
            if (!allowedMimes.includes(file.mimetype)) {
                throw new BadRequestException(
                    `File ${file.originalname} has invalid type. Allowed types: ${allowedMimes.join(', ')}`
                );
            }

            const fileExtension = file.originalname.toLowerCase().slice(
                ((file.originalname.lastIndexOf('.') - 1) >>> 0) + 2
            );

            if (!allowedExtensions.includes('.' + fileExtension)) {
                throw new BadRequestException(
                    `File ${file.originalname} has invalid extension. Allowed: ${allowedExtensions.join(', ')}`
                );
            }

            const maxSize = 5 * 1024 * 1024;
            if (file.size > maxSize) {
                throw new BadRequestException(
                    `File ${file.originalname} is too large. Maximum size: 5MB`
                );
            }

            if (file.size === 0) {
                throw new BadRequestException(`File ${file.originalname} is empty`);
            }
        });
    }

    // Статические методы для удобного создания
    static strict(minCount: number = 4, maxCount: number = 5) {
        return new FilesValidationPipe(minCount, maxCount, false);
    }

    static optional(minCount: number = 4, maxCount: number = 5) {
        return new FilesValidationPipe(minCount, maxCount, true);
    }
}