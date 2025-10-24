// services/photo-storage.service.ts
import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join, extname } from 'path';
import { v4 as uuidv4 } from 'uuid';

export interface PhotoUploadResult {
    filename: string;
    originalName: string;
    filePath: string;
    url: string;
    size: number;
    mimetype: string;
}

@Injectable()
export class PhotoStorageService {
    private readonly baseUploadPath = './uploads';
    private readonly host = 'localhost:3000';
    private readonly baseUrl = `${this.host}/uploads`;

    /**
     * Сохранить фотографии для продукта
     */
    async saveProductPhotos(
        productId: string,
        files: Express.Multer.File[],
    ): Promise<PhotoUploadResult[]> {
        const folder = `products/${productId}`;
        const uploadPath = join(this.baseUploadPath, folder);
        await this.ensureDirectoryExists(uploadPath);

        const uploadPromises = files.map(file =>
            this.saveSinglePhoto(file, folder, uploadPath)
        );

        return Promise.all(uploadPromises);
    }

    /**
     * Сохранить аватар пользователя
     */
    async saveUserAvatar(
        userId: string,
        file: Express.Multer.File,
    ): Promise<PhotoUploadResult> {
        const folder = `users/${userId}`;
        const uploadPath = join(this.baseUploadPath, folder);
        await this.ensureDirectoryExists(uploadPath);

        return this.saveSinglePhoto(file, folder, uploadPath);
    }

    /**
     * Удалить фотографии продукта
     */
    async deleteProductPhotos(productId: string): Promise<void> {
        const folder = `products/${productId}`;
        return this.deleteFolderRecursive(folder);
    }

    /**
     * Удалить аватар пользователя
     */
    async deleteUserAvatar(userId: string): Promise<void> {
        const folder = `users/${userId}`;
        return this.deleteFolderRecursive(folder);
    }

    /**
     * Удалить конкретную фотографию
     */
    async deletePhoto(filename: string, folder: string): Promise<void> {
        const filePath = join(this.baseUploadPath, folder, filename);

        try {
            await fs.unlink(filePath);
        } catch (error) {
            // Игнорируем ошибку если файл не существует
        }
    }

    // Приватные методы

    private async saveSinglePhoto(
        file: Express.Multer.File,
        folder: string,
        uploadPath: string
    ): Promise<PhotoUploadResult> {
        const fileExt = extname(file.originalname);
        const filename = `${uuidv4()}${fileExt}`;
        const filePath = join(uploadPath, filename);

        await fs.writeFile(filePath, file.buffer);

        const fullUrl = `${this.baseUrl}/${folder}/${filename}`;

        return {
            filename,
            originalName: file.originalname,
            filePath,
            url: fullUrl,
            size: file.size,
            mimetype: file.mimetype
        };
    }

    private async ensureDirectoryExists(path: string): Promise<void> {
        try {
            await fs.access(path);
        } catch {
            await fs.mkdir(path, { recursive: true });
        }
    }

    private async deleteFolderRecursive(folder: string): Promise<void> {
        const folderPath = join(this.baseUploadPath, folder);

        try {
            // Проверяем существует ли папка
            await fs.access(folderPath);

            // Читаем содержимое папки
            const items = await fs.readdir(folderPath);

            // Удаляем все файлы в папке
            const deletePromises = items.map(item => {
                const itemPath = join(folderPath, item);
                return fs.unlink(itemPath);
            });

            await Promise.all(deletePromises);

            // Удаляем саму папку
            await fs.rmdir(folderPath);

        } catch (error) {
            // Игнорируем ошибку если папка не существует
            if (error.code !== 'ENOENT') {
                throw error;
            }
        }
    }

    private async deleteAllPhotos(folder: string): Promise<void> {
        const folderPath = join(this.baseUploadPath, folder);

        try {
            const files = await fs.readdir(folderPath);
            const deletePromises = files.map(file =>
                fs.unlink(join(folderPath, file))
            );
            await Promise.all(deletePromises);
        } catch (error) {
            // Игнорируем ошибку если папка не существует
        }
    }
}