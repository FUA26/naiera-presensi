import { Module } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { DatabaseModule } from '../database/database.module';
import { TableHelperService } from '../database/helpers/table.helper';

@Module({
  imports: [DatabaseModule],
  controllers: [AttendanceController],
  providers: [AttendanceService, TableHelperService],
  exports: [AttendanceService],
})
export class AttendanceModule {}
