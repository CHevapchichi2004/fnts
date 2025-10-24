import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly userService: UserService) { }
    async canActivate(
        context: ExecutionContext,
    ): Promise<boolean> {
        const request = context.switchToHttp().getRequest<Request>()
        if (!request.session.user?.id) throw new UnauthorizedException('Authorization Required')

        const candidate = await this.userService.getById(request.session.user.id)

        if (!candidate) throw new UnauthorizedException('Authorization Required')

        return true
    }
}