import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

// Establecemos el prefijo para que los endpoints lo mantengan
  app.setGlobalPrefix('api')

  // las propertis nos obligan a lanzar error cuando vienen propiedades que no deberian venir
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );  

  // Por defecto en el puerto 3000
  await app.listen(process.env.PORT ?? 3001);
  console.log(`Server running on port ${envs.port}`)
}
bootstrap();
