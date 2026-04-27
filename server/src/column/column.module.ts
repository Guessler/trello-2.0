import { Module } from '@nestjs/common';
import { ColumnService } from './column.service';
import { ColumnController } from './column.controller';
import { Dashboard } from 'src/dashboard/entities/dashboard.entity';
import { Card } from 'src/card/entities/card.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Dashboard, Card])],
  controllers: [ColumnController],
  providers: [ColumnService],
})
export class ColumnModule {}
