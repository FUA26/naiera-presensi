import {
  mysqlTable,
  int,
  varchar,
  timestamp,
  mysqlEnum,
  text,
} from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';
import { users } from './users.schema';

export const presensi = mysqlTable('presensi', {
  id: int('id').primaryKey().autoincrement(),
  userId: int('user_id').notNull(),
  type: mysqlEnum('type', ['check_in', 'check_out']).notNull(),
  timestamp: timestamp('timestamp').notNull().defaultNow(),
  latitude: varchar('latitude', { length: 50 }),
  longitude: varchar('longitude', { length: 50 }),
  photo: text('photo'),
  address: text('address'),
  deviceInfo: text('device_info'),
  status: mysqlEnum('status', ['pending', 'approved', 'rejected'])
    .notNull()
    .default('pending'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const presensiRelations = relations(presensi, ({ one }) => ({
  user: one(users, {
    fields: [presensi.userId],
    references: [users.id],
  }),
}));

export type Presensi = typeof presensi.$inferSelect;
export type NewPresensi = typeof presensi.$inferInsert;
