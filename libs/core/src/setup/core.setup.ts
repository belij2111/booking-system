import { INestApplication } from '@nestjs/common';
import { enableCorsSetup, globalPrefixSetup, swaggerSetup } from '.';
import { CoreConfig } from '../config';

export function coreSetup(app: INestApplication, coreConfig: CoreConfig) {
  globalPrefixSetup(app, coreConfig);
  enableCorsSetup(app);
  swaggerSetup(app, coreConfig);
}
