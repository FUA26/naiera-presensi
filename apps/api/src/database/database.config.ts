import { registerAs } from '@nestjs/config';

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST || '172.16.26.71',
  port: parseInt(process.env.DB_PORT || '3374', 10),
  user: process.env.DB_USER || 'FingerX',
  password: process.env.DB_PASSWORD || 'tanyasatpolpp19',
  database: process.env.DB_NAME || 'sysfo_absensischema',
  connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
  queueLimit: parseInt(process.env.DB_QUEUE_LIMIT || '0', 10),
}));
