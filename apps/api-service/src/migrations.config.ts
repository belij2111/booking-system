import { DataSource, DataSourceOptions } from 'typeorm';

import { envFileBasePaths } from '@app/core/config';
import { getDbBaseOptions } from '@app/core/db';
import { join } from 'path';

const envFilePaths = envFileBasePaths(__dirname);
const dbOptions = getDbBaseOptions(envFilePaths);
const migrationsConfig: DataSourceOptions = {
  ...dbOptions,
  migrations: [join(__dirname, 'migrations', '**', '*.ts')],
  entities: [join(__dirname, '**', '*.entity.ts')],
};
export default new DataSource(migrationsConfig);
