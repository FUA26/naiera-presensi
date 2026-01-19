import { Controller, Get, Post, Patch, Param, Query, Body } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';

@ApiTags('attendance')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  @ApiOperation({ summary: 'Get all attendance records with filters' })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  @ApiQuery({ name: 'skpd', required: false })
  @ApiQuery({ name: 'pegawaiId', required: false })
  @ApiQuery({ name: 'status', required: false })
  @ApiResponse({ status: 200, description: 'Returns attendance records' })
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
  @ApiOperation({ summary: 'Get single attendance record' })
  @ApiParam({ name: 'id', description: 'Record ID' })
  @ApiResponse({ status: 200, description: 'Returns attendance record' })
  @ApiResponse({ status: 404, description: 'Record not found' })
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
  @ApiOperation({ summary: 'Update attendance record' })
  @ApiParam({ name: 'id', description: 'Record ID' })
  @ApiResponse({ status: 200, description: 'Record updated successfully' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  async update(
    @Param('id') id: string,
    @Body() updates: any,
  ) {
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
  @ApiOperation({ summary: 'Calculate attendance (terlambat & pulang awal)' })
  @ApiQuery({ name: 'date', required: true })
  @ApiQuery({ name: 'skpd', required: true })
  @ApiResponse({ status: 200, description: 'Calculation completed' })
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
  @ApiOperation({ summary: 'Generate missing attendance records (TK)' })
  @ApiQuery({ name: 'date', required: true })
  @ApiQuery({ name: 'skpd', required: true })
  @ApiResponse({ status: 200, description: 'Missing records generated' })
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
