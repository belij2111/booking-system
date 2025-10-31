import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CoreConfig } from '@app/core/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const coreConfig = app.get<CoreConfig>(CoreConfig);
  const port = coreConfig.PORT;
  await app.listen(port, () => console.log(`Server running on port ${port}`));
}
bootstrap();
