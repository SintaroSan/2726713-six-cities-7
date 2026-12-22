import convict from 'convict';
import { config } from 'dotenv';
import { Logger } from '../logger/index.js';

export function loadEnvironment<T>(schema: convict.Config<T>, logger: Logger): T {
  const parsedOutput = config({ quiet: true });

  if (parsedOutput.error) {
    logger.warn('.env file not found, only environment variables will be used');
  } else {
    logger.info('.env file found and successfully parsed');
  }

  schema.load({});
  schema.validate({ allowed: 'strict', output: (message) => logger.info(message) });

  return schema.getProperties();
}
