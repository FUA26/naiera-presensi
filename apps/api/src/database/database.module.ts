import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { DATABASE_CONNECTION } from './database.constants';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: DATABASE_CONNECTION,
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const connection = mysql.createPool({
          host: configService.get('database.host', 'localhost'),
          port: configService.get('database.port', 3306),
          user: configService.get('database.user', 'root'),
          password: configService.get('database.password', ''),
          database: configService.get('database.database', 'presensi_db'),
          connectionLimit: configService.get('database.connectionLimit', 10),
          queueLimit: configService.get('database.queueLimit', 0),
        });

        return drizzle({ client: connection });
      },
    },
  ],
  exports: [DATABASE_CONNECTION],
})
export class DatabaseModule {}
