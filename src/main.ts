import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ENV } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log(`  =================================
    ======= ENV: ${ENV.NODE_ENV} ========
    🚀 App listening on the port ${ENV.PORT}
    =================================`);
}

bootstrap();
