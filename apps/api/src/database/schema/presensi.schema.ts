import {
  mysqlTable,
  bigint,
  int,
  varchar,
  text,
  date,
  decimal,
  timestamp,
} from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';
import { pegawai } from './pegawai.schema';

// Base table for current year
export const presensi = mysqlTable('tbRwKehadiran', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  idContact: bigint('id_contact', { mode: 'number' }).notNull(), // idelektronik from tbPegawai
  tgl: date('tgl').notNull(),
  idShift: int('id_shift'),
  masuk: varchar('masuk', { length: 5 }), // HH:MM format
  keluar: varchar('keluar', { length: 5 }), // HH:MM format
  terlambat: int('terlambat'), // in minutes
  lembur: int('lembur'), // in minutes
  pulangAwal: int('pulang_awal'), // in minutes
  keterangan: varchar('keterangan', { length: 250 }),
  status: varchar('status', { length: 50 }), // TK, DL, CUTI, SAKIT, IJIN, DD, TB, etc.
  hadir: int('hadir'), // 0: Tidak Hadir, 1: Hadir
  lokasi: text('lokasi'),
  lokasiKeluar: text('lokasi_keluar'),
  verifikasi: varchar('verifikasi', { length: 50 }),
  ceklog2: varchar('ceklog2', { length: 5 }),
  ceklog3: varchar('ceklog3', { length: 5 }),
  idtbPegawai: bigint('idtbPegawai', { mode: 'number' }),
  skpd: int('skpd').notNull(),
  persentase: decimal('persentase', { precision: 11, scale: 2 }).default('0.00'),
  persentase2: decimal('persentase2', { precision: 11, scale: 2 }).default('0.00'),
  jadwalMasuk: varchar('jadwal_masuk', { length: 5 }),
  jadwalKeluar: varchar('jadwal_keluar', { length: 5 }),
  foto: text('foto'),
  foto2: text('foto2'),
  createdDate: timestamp('created_date'),
  cuti: varchar('cuti', { length: 1 }),
  idCuti: int('idCuti'),
  dlApprovedDate: date('dlApprovedDate'),
  dlApprovedBy: bigint('dlApprovedBy', { mode: 'number' }),
});

export const presensiRelations = relations(presensi, ({ one }) => ({
  pegawai: one(pegawai, {
    fields: [presensi.idtbPegawai],
    references: [pegawai.idtbPegawai],
  }),
}));

export type Presensi = typeof presensi.$inferSelect;
export type NewPresensi = typeof presensi.$inferInsert;

// Helper function to get table name based on year
export function getTableNameForYear(year: number): string {
  const currentYear = new Date().getFullYear();
  return year === currentYear ? 'tbRwKehadiran' : `tbRwKehadiran${year}`;
}

// List of available partitioned tables
export const PARTITIONED_YEARS = [2013, 2014, 2015, 2016, 2017, 2018, 2020, 2021, 2022, 2023, 2024];
