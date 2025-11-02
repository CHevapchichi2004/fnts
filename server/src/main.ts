import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as session from 'express-session'
import { RedisStore } from 'connect-redis';
import { createClient } from 'redis';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import express from 'express';
import { sizeEnum } from 'generated/prisma';
import { GlobalExceptionFilter } from './filters/ecxeptionFitler';

declare module 'express-session' {
  interface SessionData {
    cart?: {
      products: { id: string, quantity: number, price: number, size: sizeEnum }[];
    };
    user?: {
      id: string;
      username: string;
    };

  }
}


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  let redisClient = createClient({ url: 'redis://redis:6379' })

  redisClient.on('error', (err) => console.log('Redis Client Error', err));
  redisClient.on('connect', () => console.log('Redis Client Connected'));
  redisClient.on('ready', () => console.log('Redis Client Ready'));
  redisClient.on('end', () => console.log('Redis Client Disconnected'));

  // Подключаемся к Redis
  await redisClient.connect();
  // Initialize store.
  let redisStore = new RedisStore({
    client: redisClient,
    prefix: "sessions:",
    disableTouch: true,
    disableTTL: false,
  })



  // app.use(session({
  //   store: redisStore,
  //   secret: 'SECRET',
  //   resave: false,
  //   saveUninitialized: true,
  //   name: 'auth',
  //   cookie: {
  //     maxAge: 1000 * 60 * 60 * 24 * 5,
  //     httpOnly: true,
  //     sameSite: 'lax',
  //     secure: false
  //   }
  // }))

  // Сначала создаем базовую сессию для определения типа пользователя
  const baseSessionMiddleware = session({
    store: redisStore,
    secret: 'BASE_SECRET_KEY',
    resave: false,
    saveUninitialized: true,
    name: 'temp_session',
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 день по умолчанию
      httpOnly: true,
      sameSite: 'lax',
      secure: false
    }
  });
  app.enableCors({
    origin: 'http://localhost:7777', // ваш фронтенд URL
    credentials: true, // важно!
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
  });
  app.use(baseSessionMiddleware);

  app.use((req, _, next) => {
    if (req.session.user) {
      req.session.cookie.maxAge = 1000 * 60 * 60 * 24 * 30;
      req.session.cookie.name = 'user_session';
    } else {
      req.session.cookie.maxAge = 1000 * 60 * 60 * 2
      req.session.cookie.name = 'guest_session';
    }

    req.session.save((err) => {
      if (err) {
        console.error('Error updating session:', err);
      }
      next();
    });
  });


  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  app.useGlobalFilters(new GlobalExceptionFilter())


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
