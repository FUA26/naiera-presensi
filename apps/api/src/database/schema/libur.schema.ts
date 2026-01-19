import { mysqlTable, date, varchar } from 'drizzle-orm/mysql-core';

export const libur = mysqlTable('tbRwLibur', {
  tgl: date('tgl').primaryKey(),
  keterangan: varchar('keterangan', { length: 200 }),
});

export type Libur = typeof libur.$inferSelect;
export type NewLibur = typeof libur.$inferInsert;
