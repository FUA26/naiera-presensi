import 'dotenv/config';
import type { Config } from 'drizzle-kit';

export default {
  schema: './src/database/schema/**/*.ts',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: {
    host: process.env.DB_HOST || '172.16.26.71',
    port: Number(process.env.DB_PORT) || 3374,
    user: process.env.DB_USER || 'FingerX',
    password: process.env.DB_PASSWORD || 'tanyasatpolpp19',
    database: process.env.DB_NAME || 'sysfo_absensischema',
  },
  verbose: true,
  strict: true,
} satisfies Config;
