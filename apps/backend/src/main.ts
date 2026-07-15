  import { ValidationPipe, VersioningType } from '@nestjs/common';
  import { NestFactory } from '@nestjs/core';
  import { ConfigService } from '@nestjs/config';
  import helmet from 'helmet';

  import { AppModule } from './app.module';

  import { HttpExceptionFilter } from './common/filters/http-exception.filter';
  import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor';
  import { setupSwagger } from './config/swagger';

  async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const configService = app.get(ConfigService);

    // Security Headers
    app.use(helmet());

    // CORS
    app.enableCors({
      origin: configService.get<string>('config.app.frontendUrl'),
      credentials: true,
    });

    // Global API Prefix
    app.setGlobalPrefix('api');

    // API Versioning
    app.enableVersioning({
      type: VersioningType.URI,
      defaultVersion: '1',
    });

    // Global Validation
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    // Global Exception Filter
    app.useGlobalFilters(new HttpExceptionFilter());

    // Global Response Interceptor
    app.useGlobalInterceptors(new TransformResponseInterceptor());

    // Swagger
    setupSwagger(app);

    const port = configService.get<number>('config.app.port') ?? 3000;

    await app.listen(port);

    console.log(`🚀 Server running at http://localhost:${port}`);
  }

  bootstrap();