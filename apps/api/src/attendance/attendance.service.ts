import { Injectable, Inject } from '@nestjs/common';
import { DATABASE_CONNECTION } from '../database/database.constants';
import { presensi, pegawai, shiftDetail } from '../database/schema';
import { eq, and, gte, lte, desc, sql } from 'drizzle-orm';
import { TableHelperService } from '../database/helpers/table.helper';

@Injectable()
export class AttendanceService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: any,
    private readonly tableHelper: TableHelperService,
  ) {}

  /**
   * Get attendance records with filters
   * @param filters - Filter options (date, skpd, pegawaiId, etc.)
   * @returns List of attendance records
   */
  async findAll(filters: {
    startDate?: Date;
    endDate?: Date;
    skpd?: number;
    pegawaiId?: number;
    status?: string;
  }) {
    const { startDate, endDate, skpd, pegawaiId, status } = filters;

    // Determine which tables to query based on date range
    const tables = startDate && endDate
      ? this.tableHelper.getTableNamesForDateRange(startDate, endDate)
      : [this.tableHelper.getTableNameForDate(new Date())];

    // For now, just query the current table
    // TODO: Implement multi-table query for date ranges spanning multiple years
    let query = this.db
      .select({
        id: presensi.id,
        tgl: presensi.tgl,
        masuk: presensi.masuk,
        keluar: presensi.keluar,
        terlambat: presensi.terlambat,
        pulangAwal: presensi.pulangAwal,
        keterangan: presensi.keterangan,
        status: presensi.status,
        hadir: presensi.hadir,
        lokasi: presensi.lokasi,
        jadwalMasuk: presensi.jadwalMasuk,
        jadwalKeluar: presensi.jadwalKeluar,
        idtbPegawai: presensi.idtbPegawai,
        skpd: presensi.skpd,
      })
      .from(presensi);

    // Apply filters
    const conditions = [];
    if (skpd) {
      conditions.push(eq(presensi.skpd, skpd));
    }
    if (pegawaiId) {
      conditions.push(eq(presensi.idtbPegawai, pegawaiId));
    }
    if (status) {
      conditions.push(eq(presensi.status, status));
    }
    if (startDate) {
      conditions.push(gte(presensi.tgl, startDate));
    }
    if (endDate) {
      conditions.push(lte(presensi.tgl, endDate));
    }

    if (conditions.length > 0) {
      // @ts-ignore - Drizzle query builder
      query = query.where(and(...conditions));
    }

    // @ts-ignore - Drizzle query builder
    return await query.orderBy(desc(presensi.tgl)).limit(1000);
  }

  /**
   * Get single attendance record by ID
   * @param id - Record ID
   * @returns Attendance record
   */
  async findOne(id: number) {
    const result = await this.db
      .select()
      .from(presensi)
      .where(eq(presensi.id, id))
      .limit(1);

    return result[0] || null;
  }

  /**
   * Update attendance record
   * @param id - Record ID
   * @param updates - Fields to update
   * @returns Updated record
   */
  async update(id: number, updates: Partial<typeof presensi.$inferInsert>) {
    const result = await this.db
      .update(presensi)
      .set(updates)
      .where(eq(presensi.id, id))
      .returning();

    return result[0] || null;
  }

  /**
   * Calculate attendance (terlambat & pulang awal)
   * This implements the legacy calculation logic
   * @param date - Date to calculate
   * @param skpd - SKPD ID
   * @returns Calculation result
   */
  async calculateAttendance(date: Date, skpd: number) {
    // TODO: Implement the calculation logic from the legacy system
    // This involves:
    // 1. Update jadwal_masuk and jadwal_keluar from tbShiftDetail
    // 2. Calculate terlambat = masuk - jadwal_masuk (in minutes)
    // 3. Calculate pulang_awal = jadwal_keluar - keluar (in minutes)
    // 4. Handle special case when keluar is null

    return {
      success: true,
      message: 'Calculation completed',
      // data: result,
    };
  }

  /**
   * Generate missing records (data susulan)
   * Creates 'TK' (Tanpa Keterangan) records for employees without attendance
   * @param date - Date to generate
   * @param skpd - SKPD ID
   * @returns Generation result
   */
  async generateMissingRecords(date: Date, skpd: number) {
    // TODO: Implement data susulan generation
    // This involves:
    // 1. Get all active employees for the SKPD
    // 2. For each employee, check if record exists for the date
    // 3. If not exists, create TK record with default shift schedule

    return {
      success: true,
      message: 'Missing records generated',
      // data: result,
    };
  }
}
