import { mysqlTable, int, varchar, mysqlEnum } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('tbUser', {
  idtbUser: int('idtbUser').primaryKey().autoincrement(),
  skpd: int('skpd'),
  userName: varchar('userName', { length: 100 }),
  userPassword: varchar('userPassword', { length: 255 }),
  userLevel: varchar('userLevel', { length: 10 }), // '1', '2', '3', etc.
  status: int('status').notNull().default(1),
  email: varchar('email', { length: 200 }),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
