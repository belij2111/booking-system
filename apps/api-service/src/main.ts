import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CoreConfig } from '@app/core/config';
import { coreSetup } from '@app/core/setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const coreConfig = app.get<CoreConfig>(CoreConfig);
  coreSetup(app, coreConfig);
  const port = coreConfig.PORT;
  await app.listen(port, () => console.log(`Server running on port ${port}`));
}
bootstrap();
