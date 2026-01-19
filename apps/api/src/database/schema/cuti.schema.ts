import {
  mysqlTable,
  bigint,
  int,
  varchar,
  text,
  date,
} from 'drizzle-orm/mysql-core';
import { mysqlEnum } from 'drizzle-orm/mysql-core';

export const cuti = mysqlTable('tbCuti', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  idPegawai: bigint('idPegawai', { mode: 'number' }),
  namaPegawai: varchar('namaPegawai', { length: 200 }),
  skpd: int('skpd'),
  tgl: date('tgl'), // tgl Entry Data
  tglMulai: date('tglMulai'), // tgl Real Pelaksanaan
  jmlHari: int('jmlHari'),
  ket: text('ket'),
  keperluan: varchar('keperluan', { length: 10 }),
  idJenisCuti: int('idJenisCuti'),
  formCutiUrl: varchar('formCutiUrl', { length: 200 }),
});

export const jenisCuti = mysqlTable('tbJenisCuti', {
  id: int('id').primaryKey().autoincrement(),
  jenis: varchar('jenis', { length: 100 }),
  keterangan: varchar('keterangan', { length: 200 }),
});

export type Cuti = typeof cuti.$inferSelect;
export type NewCuti = typeof cuti.$inferInsert;

export type JenisCuti = typeof jenisCuti.$inferSelect;
export type NewJenisCuti = typeof jenisCuti.$inferInsert;
