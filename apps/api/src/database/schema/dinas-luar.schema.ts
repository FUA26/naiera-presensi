import { mysqlTable, int, date, datetime, varchar, text, mysqlEnum } from 'drizzle-orm/mysql-core';

export const dinasLuarApproval = mysqlTable('tbDinasLuarApproval', {
  id: int('id').primaryKey().autoincrement().unsigned(),
  idtbPegawai: int('idtbPegawai').notNull().unsigned(),
  tgl: date('tgl').notNull(),
  status: mysqlEnum('status', ['pending', 'approved', 'rejected'])
    .notNull()
    .default('pending'),
  approvedBy: varchar('approved_by', { length: 100 }),
  approvedAt: datetime('approved_at'),
  keterangan: text('keterangan'),
});

export type DinasLuarApproval = typeof dinasLuarApproval.$inferSelect;
export type NewDinasLuarApproval = typeof dinasLuarApproval.$inferInsert;
