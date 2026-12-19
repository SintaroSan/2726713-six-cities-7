import convict from 'convict';
import validator from 'convict-format-with-validator';

// Добавляем в convict форматы из validator.js: ipaddress, email, url и другие
convict.addFormats(validator);

export type RestSchema = {
  PORT: number;
  DB_HOST: string;
  SALT: string;
};

// default: null — значения по умолчанию нет, переменная обязательна.
// Если её не задать, validate() выбросит ошибку.
export const configRestSchema = convict<RestSchema>({
  PORT: {
    doc: 'Port for incoming connections',
    format: 'port',
    env: 'PORT',
    default: null,
  },
  DB_HOST: {
    doc: 'IP address of the database server (MongoDB)',
    format: 'ipaddress',
    env: 'DB_HOST',
    default: null,
  },
  SALT: {
    doc: 'Salt for password hash',
    format: String,
    env: 'SALT',
    default: null,
  },
});
