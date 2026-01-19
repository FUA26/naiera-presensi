import { Controller, Get, Post, Patch, Param, Query, Body, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('attendance')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Get all attendance records with filters',
    description: 'Retrieve attendance records from tbRwKehadiran table. Supports filtering by date range, SKPD, pegawai, and status.',
  })
  @ApiQuery({ name: 'startDate', required: false, description: 'Filter by start date (YYYY-MM-DD)', example: '2024-01-01' })
  @ApiQuery({ name: 'endDate', required: false, description: 'Filter by end date (YYYY-MM-DD)', example: '2024-12-31' })
  @ApiQuery({ name: 'skpd', required: false, description: 'Filter by SKPD ID', example: '1' })
  @ApiQuery({ name: 'pegawaiId', required: false, description: 'Filter by pegawai ID', example: '123' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by status (TK, DL, CUTI, SAKIT, etc.)', example: 'H' })
  @ApiResponse({
    status: 200,
    description: 'Returns attendance records',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', description: 'Record ID' },
              tgl: { type: 'string', format: 'date', description: 'Attendance date' },
              masuk: { type: 'string', description: 'Check-in time (HH:MM)', nullable: true },
              keluar: { type: 'string', description: 'Check-out time (HH:MM)', nullable: true },
              terlambat: { type: 'number', description: 'Late minutes', nullable: true },
              pulangAwal: { type: 'number', description: 'Early leave minutes', nullable: true },
              status: { type: 'string', description: 'Attendance status', nullable: true },
              hadir: { type: 'number', description: 'Present (1) or absent (0)', nullable: true },
              jadwalMasuk: { type: 'string', description: 'Scheduled check-in time', nullable: true },
              jadwalKeluar: { type: 'string', description: 'Scheduled check-out time', nullable: true },
            },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('skpd') skpd?: string,
    @Query('pegawaiId') pegawaiId?: string,
    @Query('status') status?: string,
  ) {
    const filters = {
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      skpd: skpd ? parseInt(skpd) : undefined,
      pegawaiId: pegawaiId ? parseInt(pegawaiId) : undefined,
      status,
    };

    const data = await this.attendanceService.findAll(filters);
    return {
      success: true,
      data,
    };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Get single attendance record',
    description: 'Retrieve a specific attendance record by ID from tbRwKehadiran.',
  })
  @ApiParam({ name: 'id', description: 'Record ID', example: '1' })
  @ApiResponse({
    status: 200,
    description: 'Returns attendance record',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: { type: 'object', description: 'Attendance record details' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    const data = await this.attendanceService.findOne(+id);
    if (!data) {
      return {
        success: false,
        message: 'Record not found',
      };
    }
    return {
      success: true,
      data,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Update attendance record',
    description: 'Update specific fields of an attendance record. Common use: update status, keterangan, or verification.',
  })
  @ApiParam({ name: 'id', description: 'Record ID', example: '1' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'IJIN', description: 'Attendance status (TK, DL, CUTI, SAKIT, IJIN, etc.)' },
        keterangan: { type: 'string', example: 'Izin keluarga', description: 'Notes/remarks' },
        verifikasi: { type: 'string', example: '1', description: 'Verification status' },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Record updated successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Record updated successfully' },
        data: { type: 'object', description: 'Updated record' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(@Param('id') id: string, @Body() updates: any) {
    const data = await this.attendanceService.update(+id, updates);
    if (!data) {
      return {
        success: false,
        message: 'Record not found',
      };
    }
    return {
      success: true,
      message: 'Record updated successfully',
      data,
    };
  }

  @Post('calculate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Calculate attendance (terlambat & pulang awal)',
    description: 'Trigger calculation for late arrival (terlambat) and early departure (pulang awal) based on jadwal_masuk and jadwal_keluar from tbShiftDetail.',
  })
  @ApiQuery({ name: 'date', required: true, description: 'Date to calculate (YYYY-MM-DD)', example: '2024-01-15' })
  @ApiQuery({ name: 'skpd', required: true, description: 'SKPD ID', example: '1' })
  @ApiResponse({
    status: 200,
    description: 'Calculation completed',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Calculation completed' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async calculate(
    @Query('date') date: string,
    @Query('skpd') skpd: string,
  ) {
    const result = await this.attendanceService.calculateAttendance(
      new Date(date),
      parseInt(skpd),
    );
    return result;
  }

  @Post('generate-missing')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Generate missing attendance records (TK)',
    description: 'Generate placeholder records for employees without attendance data. Creates "TK" (Tanpa Keterangan) status for missing records.',
  })
  @ApiQuery({ name: 'date', required: true, description: 'Date to generate (YYYY-MM-DD)', example: '2024-01-15' })
  @ApiQuery({ name: 'skpd', required: true, description: 'SKPD ID', example: '1' })
  @ApiResponse({
    status: 200,
    description: 'Missing records generated',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Missing records generated' },
        data: {
          type: 'object',
          properties: {
            generated: { type: 'number', example: 5, description: 'Number of records generated' },
            skipped: { type: 'number', example: 2, description: 'Number of records skipped (already exists)' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async generateMissing(
    @Query('date') date: string,
    @Query('skpd') skpd: string,
  ) {
    const result = await this.attendanceService.generateMissingRecords(
      new Date(date),
      parseInt(skpd),
    );
    return result;
  }
}
