import { mysqlTable, bigint, int, varchar } from 'drizzle-orm/mysql-core';

export const shift = mysqlTable('tbShift', {
  id: int('id').primaryKey().autoincrement(),
  namaShift: varchar('nama_shift', { length: 50 }).notNull(),
  tipe: varchar('tipe', { length: 50 }),
});

export const shiftDetail = mysqlTable('tbShiftDetail', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  idShift: bigint('id_shift', { mode: 'number' }).notNull(),
  hari: int('hari'), // 1-7 (Senin-Minggu)
  jamMasuk: varchar('jam_masuk', { length: 5 }), // HH:MM
  jamKeluar: varchar('jam_keluar', { length: 5 }), // HH:MM
});

export type Shift = typeof shift.$inferSelect;
export type NewShift = typeof shift.$inferInsert;

export type ShiftDetail = typeof shiftDetail.$inferSelect;
export type NewShiftDetail = typeof shiftDetail.$inferInsert;
