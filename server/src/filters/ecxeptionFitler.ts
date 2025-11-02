import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
    BadRequestException,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const { status, message, error, details } = this.getErrorInfo(exception);

        // Логируем ошибку
        this.logError(exception, request, status);

        // Формируем ответ
        const responseBody: any = {
            success: false,
            statusCode: status,
            message,
            error,
            timestamp: new Date().toISOString(),
            path: request.url,
        };

        // Добавляем details только для ошибок валидации
        if (details && details.length > 0) {
            responseBody.details = details;
        }

        // Для development среды добавляем stack trace
        if (process.env.NODE_ENV === 'development' && exception instanceof Error) {
            responseBody.stack = exception.stack;
        }

        response.status(status).json(responseBody);
    }

    private getErrorInfo(exception: unknown): {
        status: number;
        message: string | string[];
        error: string;
        details?: any[];
    } {
        // HTTP исключения NestJS
        if (exception instanceof HttpException) {
            const status = exception.getStatus();
            const response = exception.getResponse();

            // Проверяем, есть ли кастомный message от пользователя
            const hasCustomMessage = this.hasCustomMessage(exception, response);

            // Если есть кастомный message, используем его как есть
            if (hasCustomMessage) {
                const customMessage = this.extractCustomMessage(response);
                return {
                    status,
                    message: customMessage,
                    error: this.translateError(exception),
                };
            }

            // Обработка 404 ошибок
            if (exception instanceof NotFoundException) {
                return {
                    status,
                    message: 'Ресурс не найден',
                    error: 'Не найдено',
                };
            }

            // Обработка 401 ошибок
            if (exception instanceof UnauthorizedException) {
                return {
                    status,
                    message: 'Не авторизован',
                    error: 'Не авторизован',
                };
            }

            // Обработка ошибок валидации (BadRequestException с массивом ошибок)
            if (exception instanceof BadRequestException && this.isValidationError(response)) {
                return {
                    status,
                    message: 'Ошибка валидации данных',
                    error: 'Неверный запрос',
                    details: this.formatValidationErrors(response),
                };
            }

            // Стандартные HTTP исключения
            return {
                status,
                message: this.translateMessage(exception, response),
                error: this.translateError(exception),
            };
        }

        // Общие Error объекты
        if (exception instanceof Error) {
            return {
                status: HttpStatus.INTERNAL_SERVER_ERROR,
                message: 'Внутренняя ошибка сервера',
                error: 'Внутренняя ошибка',
            };
        }

        // Неизвестные ошибки
        return {
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Внутренняя ошибка сервера',
            error: 'Неизвестная ошибка',
        };
    }

    private hasCustomMessage(exception: HttpException, response: any): boolean {
        // Если response - строка, то это кастомный message
        if (typeof response === 'string') {
            return true;
        }

        // Если response - объект с полем message
        if (typeof response === 'object' && response.message) {
            // Если это массив - это ошибки валидации, не кастомное сообщение
            if (Array.isArray(response.message)) {
                return false;
            }

            // Для UnauthorizedException всегда проверяем кастомный message
            if (exception instanceof UnauthorizedException) {
                const standardUnauthorizedMessages = ['Unauthorized', 'Не авторизован'];
                return !standardUnauthorizedMessages.includes(response.message);
            }

            // Для других исключений проверяем стандартные сообщения
            const standardMessages = [
                'Unauthorized',
                'Forbidden',
                'Not Found',
                'Internal server error',
                'Bad Request',
                'Conflict',
                'Не авторизован',
                'Доступ запрещен',
                'Не найдено',
                'Внутренняя ошибка сервера',
                'Неверный запрос',
                'Конфликт данных'
            ];

            return !standardMessages.includes(response.message);
        }

        return false;
    }

    private extractCustomMessage(response: any): string {
        if (typeof response === 'string') {
            return response;
        }
        if (typeof response === 'object' && response.message) {
            return response.message;
        }
        return String(response);
    }

    private translateMessage(exception: HttpException, response: any): string | string[] {
        const originalMessage = typeof response === 'string' ? response : response?.message || exception.message;

        // Перевод распространенных сообщений об ошибках
        const messageTranslations: { [key: string]: string } = {
            'Unauthorized': 'Не авторизован',
            'Forbidden': 'Доступ запрещен',
            'Not Found': 'Не найдено',
            'Internal server error': 'Внутренняя ошибка сервера',
            'Bad Request': 'Неверный запрос',
            'Conflict': 'Конфликт данных',
            'Too Many Requests': 'Слишком много запросов',
            'Service Unavailable': 'Сервис недоступен',
            'Gateway Timeout': 'Таймаут шлюза',
        };

        if (Array.isArray(originalMessage)) {
            return originalMessage.map(msg => this.translateValidationMessage(msg));
        }

        return messageTranslations[originalMessage] || originalMessage;
    }

    private translateError(exception: HttpException): string {
        const errorName = exception.name;

        const errorTranslations: { [key: string]: string } = {
            'UnauthorizedException': 'Не авторизован',
            'ForbiddenException': 'Запрещено',
            'NotFoundException': 'Не найдено',
            'BadRequestException': 'Неверный запрос',
            'ConflictException': 'Конфликт',
            'InternalServerErrorException': 'Внутренняя ошибка сервера',
            'MethodNotAllowedException': 'Метод не разрешен',
            'RequestTimeoutException': 'Таймаут запроса',
            'GatewayTimeoutException': 'Таймаут шлюза',
            'ServiceUnavailableException': 'Сервис недоступен',
            'PayloadTooLargeException': 'Слишком большой объем данных',
            'UnsupportedMediaTypeException': 'Неподдерживаемый тип медиа',
            'NotAcceptableException': 'Неприемлемо',
        };

        return errorTranslations[errorName] || errorName;
    }

    // ... остальные методы остаются без изменений ...
    private translateValidationMessage(message: string): string {
        const validationTranslations: { [key: string]: string } = {
            'must be an email': 'должно быть email адресом',
            'must not be empty': 'не должно быть пустым',
            'must be longer than or equal to': 'должно быть длиннее или равно',
            'must be shorter than or equal to': 'должно быть короче или равно',
            'must be a string': 'должно быть строкой',
            'must be a number': 'должно быть числом',
            'must be a boolean': 'должно быть логическим значением',
            'must be a date': 'должно быть датой',
            'must be an array': 'должно быть массивом',
            'must be enum': 'должно быть одним из допустимых значений',
            'should not be empty': 'не должно быть пустым',
            'is required': 'обязательно для заполнения',
            'must be a positive number': 'должно быть положительным числом',
            'must be a valid integer': 'должно быть целым числом',
            'must match pattern': 'должно соответствовать формату',
        };

        let translatedMessage = message;
        for (const [eng, rus] of Object.entries(validationTranslations)) {
            if (message.includes(eng)) {
                translatedMessage = message.replace(eng, rus);
                break;
            }
        }

        return translatedMessage;
    }

    private isValidationError(error: any): boolean {
        return (
            (error?.statusCode === HttpStatus.BAD_REQUEST && Array.isArray(error?.message)) ||
            (Array.isArray(error?.message) && error.message.every((msg: any) => typeof msg === 'string'))
        );
    }

    private formatValidationErrors(validationError: any): any[] {
        const messages = validationError.message;

        if (!Array.isArray(messages)) {
            return [{ message: this.translateValidationMessage(validationError.message || 'Ошибка валидации') }];
        }

        return messages.map((message: string) => {
            const fieldMatch = message.match(/(\w+)\s/);
            const field = fieldMatch ? fieldMatch[1].toLowerCase() : 'unknown';

            return {
                field,
                message: this.translateValidationMessage(message),
                constraint: this.extractConstraint(message),
            };
        });
    }

    private extractConstraint(message: string): string {
        if (message.includes('must be an email')) return 'isEmail';
        if (message.includes('must not be empty')) return 'isNotEmpty';
        if (message.includes('must be longer than')) return 'minLength';
        if (message.includes('must be shorter than')) return 'maxLength';
        if (message.includes('must be a string')) return 'isString';
        if (message.includes('must be a number')) return 'isNumber';
        if (message.includes('must be a boolean')) return 'isBoolean';
        if (message.includes('must be a date')) return 'isDate';
        if (message.includes('must be an array')) return 'isArray';
        if (message.includes('must be enum')) return 'isEnum';
        return 'custom';
    }

    private logError(exception: unknown, request: Request, status: number): void {
        const logContext = {
            method: request.method,
            url: request.url,
            status,
            userAgent: request.headers['user-agent'],
            ip: request.ip,
            userId: (request as any).user?.id,
        };

        const errorMessage = this.getErrorMessage(exception);

        if (status >= 500) {
            this.logger.error(
                `Server Error: ${errorMessage}`,
                (exception as Error)?.stack,
                JSON.stringify(logContext),
            );
        } else if (status >= 400) {
            this.logger.warn(
                `Client Error: ${errorMessage}`,
                JSON.stringify(logContext),
            );
        }
    }

    private getErrorMessage(exception: unknown): string {
        if (exception instanceof HttpException) {
            const response = exception.getResponse();
            if (typeof response === 'string') return response;

            if (exception instanceof NotFoundException) {
                return 'Resource not found';
            }

            if (this.isValidationError(response)) {
                const messages = (response as any).message;
                return `Validation failed with ${Array.isArray(messages) ? messages.length : 0} errors`;
            }

            return (response as any).message || exception.message;
        }
        if (exception instanceof Error) {
            return exception.message;
        }
        return 'Unknown error occurred';
    }
}