import {
  mysqlTable,
  varchar,
  int,
  timestamp,
  mysqlEnum,
} from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';
import { presensi } from './presensi.schema';

export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement(),
  username: varchar('username', { length: 255 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  fullName: varchar('full_name', { length: 255 }),
  role: mysqlEnum('role', ['admin', 'user']).notNull().default('user'),
  isActive: int('is_active', { mode: 'boolean' }).notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const usersRelations = relations(users, ({ many }) => ({
  presensi: many(presensi),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
