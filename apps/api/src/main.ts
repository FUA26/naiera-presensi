import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw error if non-whitelisted properties are present
      transform: true, // Automatically transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // Convert primitive types implicitly
      },
    }),
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Naiera Presensi API')
    .setDescription(`
      API documentation for Naiera Presensi application

      ## Authentication
      Most endpoints require JWT authentication. Use /auth/login to get a token.
      Include the token in the Authorization header: \`Bearer <token>\`

      ## Response Format
      All endpoints return a consistent response format:
      - \`success\`: boolean indicating operation success
      - \`message\`: descriptive message
      - \`data\`: response payload (if applicable)

      ## Error Handling
      - 400: Bad Request - Invalid input data
      - 401: Unauthorized - Invalid or missing token
      - 403: Forbidden - Insufficient permissions
      - 404: Not Found - Resource not found
      - 500: Internal Server Error - Server error
    `)
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token obtained from /auth/login',
        in: 'header',
      },
      'JWT-auth', // This name will be used in @ApiBearerAuth()
    )
    .addTag('app', 'Application health check')
    .addTag('auth', 'Authentication & user management')
    .addTag('attendance', 'Attendance records & calculations')
    .addTag('employees', 'Employee management (coming soon)')
    .addTag('reports', 'Attendance reports (coming soon)')
    .addTag('leaves', 'Leave management (coming soon)')
    .addTag('shifts', 'Shift management (coming soon)')
    .addTag('departments', 'Department/SKPD management (coming soon)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      tryItOutEnabled: true,
      defaultModelsExpandDepth: 2,
      defaultModelExpandDepth: 2,
    },
    customSiteTitle: 'Naiera Presensi API Docs',
  });

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`Swagger documentation: ${await app.getUrl()}/api/docs`);
}

void bootstrap();
