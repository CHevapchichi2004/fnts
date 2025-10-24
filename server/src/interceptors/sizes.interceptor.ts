import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class FormDataInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const request = context.switchToHttp().getRequest();

        if (request.body && typeof request.body.sizes === 'string') {
            console.log(request.body, 'interceptor')
            try {
                request.body.sizes = JSON.parse(request.body.sizes);
            } catch (error) {
                // Можно выбросить ошибку или оставить как есть
                console.error('Error parsing sizes:', error);
            }
        }

        return next.handle();
    }
}