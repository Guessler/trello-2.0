import { Module } from '@nestjs/common';
import { MemberService } from './member.service';
import { MemberController } from './member.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dashboard } from 'src/dashboard/entities/dashboard.entity';
import { Member } from './entities/member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dashboard, Member])],
  controllers: [MemberController],
  providers: [MemberService],
})
export class MemberModule {}
