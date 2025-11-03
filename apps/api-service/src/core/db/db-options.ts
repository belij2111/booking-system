import { envFileBasePaths } from '@app/core/config';
import { getDbBaseOptions } from '@app/core/db';

const envFilePaths = envFileBasePaths(__dirname);
export const dbOptions = getDbBaseOptions(envFilePaths);
