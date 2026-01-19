import { mysqlTable, bigint, int, varchar } from 'drizzle-orm/mysql-core';

export const satker = mysqlTable('tbSatKerja', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  nama: varchar('nama', { length: 100 }),
  email: varchar('email', { length: 100 }),
  website: varchar('website', { length: 100 }),
  noUrut: int('no_urut'),
  jenisSatker: int('jenis_satker'),
  lat: varchar('lat', { length: 50 }),
  lon: varchar('lon', { length: 50 }),
  mesin: varchar('mesin', { length: 50 }),
  induk: bigint('induk', { mode: 'number' }).default(0),
  nAnak: int('nAnak').default(0),
});

export type Satker = typeof satker.$inferSelect;
export type NewSatker = typeof satker.$inferInsert;
