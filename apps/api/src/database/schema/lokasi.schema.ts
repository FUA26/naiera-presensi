import { mysqlTable, bigint, int, varchar, text } from 'drizzle-orm/mysql-core';

export const lokasi = mysqlTable('tbLokasi', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  namaLokasi: varchar('nama_lokasi', { length: 200 }),
  lat: varchar('lat', { length: 100 }),
  long: varchar('long', { length: 100 }),
  radius: int('radius'), // in meters
});

export type Lokasi = typeof lokasi.$inferSelect;
export type NewLokasi = typeof lokasi.$inferInsert;
