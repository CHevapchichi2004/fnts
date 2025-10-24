import { Controller, Get, Post, Body, Patch, Param, Delete, Session, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto, LoginDto, registrationDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';

import 'express-session';
import { Request, Response } from 'express';
import { AuthGuard } from 'src/guards/authGuard';
import { sizeEnum } from 'generated/prisma';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('registration')
  registration(@Body() dto: registrationDto, @Req() req: Request) {
    return this.authService.registration(dto, req)
  }

  @Post('login')
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.authService.login(dto, req)
  }
  @UseGuards(AuthGuard)
  @Get('logout')
  async logout(@Req() req: Request) {
    const resp = await this.authService.logout(req)
    return resp
  }

  @Get('check')
  checkSession(@Req() req: Request) {
    return {
      reqSes: req.session,
    }
  }
}
