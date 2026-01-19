import { Injectable } from '@nestjs/common';
import { getTableNameForYear, PARTITIONED_YEARS } from '../schema/presensi.schema';

/**
 * Helper service for handling dynamic table partitioning
 * The legacy system partitions attendance data by year (tbRwKehadiranYYYY)
 */
@Injectable()
export class TableHelperService {
  /**
   * Get the correct table name for a specific date
   * @param date - The date to query
   * @returns The correct table name (tbRwKehadiran or tbRwKehadiranYYYY)
   */
  getTableNameForDate(date: Date): string {
    const year = date.getFullYear();
    return getTableNameForYear(year);
  }

  /**
   * Get the correct table name for a specific year
   * @param year - The year
   * @returns The correct table name (tbRwKehadiran or tbRwKehadiranYYYY)
   */
  getTableNameForYear(year: number): string {
    return getTableNameForYear(year);
  }

  /**
   * Get all available partitioned years
   * @returns Array of years that have partitioned tables
   */
  getAvailableYears(): number[] {
    return [...PARTITIONED_YEARS, new Date().getFullYear()];
  }

  /**
   * Check if a year has a partitioned table
   * @param year - The year to check
   * @returns true if the partitioned table exists
   */
  hasPartitionedTable(year: number): boolean {
    const currentYear = new Date().getFullYear();
    if (year === currentYear) return true;
    return PARTITIONED_YEARS.includes(year);
  }

  /**
   * Get table names for a date range
   * Useful for queries that span multiple years
   * @param startDate - Start date
   * @param endDate - End date
   * @returns Array of unique table names needed for the range
   */
  getTableNamesForDateRange(startDate: Date, endDate: Date): string[] {
    const tables = new Set<string>();
    const current = new Date(startDate);

    while (current <= endDate) {
      tables.add(this.getTableNameForDate(current));
      current.setFullYear(current.getFullYear() + 1);
      current.setDate(1);
      current.setMonth(0);
    }

    return Array.from(tables);
  }
}
