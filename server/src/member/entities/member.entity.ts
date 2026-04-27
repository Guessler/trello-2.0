import { Dashboard } from 'src/dashboard/entities/dashboard.entity';
import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

export enum memberRole {
  OWNER = 'owner',
  EDITOR = 'editor',
  VIEWER = 'viewer',
}

@Entity('dashboard_members')
@Unique(['userId', 'dashboardId'])
export class Member {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  userId: string;

  @Column()
  dashboardId: string;

  @ManyToOne(() => User, (user) => user.memberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Dashboard, (dashboard) => dashboard.members, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'dashboardId' })
  dashboard: Dashboard;

  @Column({
    type: 'varchar',
    length: 20,
    default: memberRole.VIEWER,
  })
  role: memberRole;

  @CreateDateColumn()
  joinedAt: Date;

  @Column({ default: true })
  isActive: boolean;
}
