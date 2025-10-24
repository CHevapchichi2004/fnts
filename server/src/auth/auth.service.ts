import { ConflictException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto, LoginDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';
import { verify, hash } from 'argon2';
import { Request, Response } from 'express'
import { CartService } from 'src/cart/cart.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService, private readonly cartService: CartService) { }
  async registration({ email, password, username }: CreateUserDto, req: Request) {
    const isExist = await this.userService.getByEmail(email)

    if (isExist) {
      throw new ConflictException('User with the same email address is exist. Use other email addres or change your password.')
    }
    const hashPassword = await hash(password)

    const user = await this.userService.create({
      username,
      email,
      password: hashPassword,

    })

    await this.cartService.mergeCart(req, user.id)

    req.session.user = { id: user.id, username: user.username }

    await this.saveSession(req)

    return { user, session: req.session }
  }

  async login(dto: LoginDto, req: Request) {
    const candidate = await this.userService.getByEmail(dto.email)

    if (!candidate) throw new UnauthorizedException('Invalid email or password. Please, check your data and try again.')

    const isPasswordValid = await verify(candidate.password, dto.password)

    if (!isPasswordValid) throw new UnauthorizedException('Invalid email or password. Please, check your data and try again.')

    console.log(isPasswordValid)

    req.session.user = { id: candidate.id, username: candidate.username }

    await this.saveSession(req)

    return { candidate, session: req.session }
  }

  // async logout(req: Request, res: Response) {
  //   await this.destroySesson(req, res)
  //   return {}
  // }

  // private destroySesson(req: Request, res: Response) {
  //   return new Promise((resolve, reject) => {
  //     req.session.destroy((err) => {
  //       if (err) {
  //         console.error('Error saving session:', err);
  //         reject({ error: 'Failed to save session' });
  //       } else {
  //         res.clearCookie('auth');
  //         resolve({ message: 'Session saved successfully' });
  //       }
  //     });
  //   });
  // }
  async logout(req: Request) {

    try {
      await this.destroySession(req);

      return {
        message: 'Logout successful',
        success: true
      };
    } catch (error) {
      return {
        message: 'Logout failed',
        success: false,
        error: error.message
      };
    }
  }

  private destroySession(req: Request): Promise<void> {
    return new Promise((resolve, reject) => {

      if (!req.session) {
        resolve();
        return;
      }
      req.session.destroy((err) => {

        if (err) {
          reject(err);
          return;
        }

        // if (res.clearCookie) {
        //   try {
        //     res.clearCookie('auth');
        //     console.log('4.3 Cookie cleared');
        //   } catch (cookieError) {
        //     console.log('4.4 Cookie clear error:', cookieError);
        //   }
        // }

        resolve();
      });
    });
  }


  private saveSession(req: Request) {
    return new Promise((resolve, reject) => {
      req.session.save((err) => {
        if (err) {
          console.error('Error saving session:', err);
          reject({ error: 'Failed to save session' });
        } else {
          resolve({ message: 'Session saved successfully' });
        }
      });
    });
  }
}
