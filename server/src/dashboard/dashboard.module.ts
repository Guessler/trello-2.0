import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dashboard } from './entities/dashboard.entity';
import { Member } from 'src/member/entities/member.entity';
import { TaskColumn } from 'src/column/entities/column.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dashboard, Member, TaskColumn])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
