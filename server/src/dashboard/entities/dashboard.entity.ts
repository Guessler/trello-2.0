import { TaskColumn } from 'src/column/entities/column.entity';
import { Member } from 'src/member/entities/member.entity';
import { User } from 'src/user/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Dashboard {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  title: string;
  @Column()
  owner: string;

  @OneToMany(() => Member, (member) => member.dashboard)
  members: Member[];
  @ManyToOne(() => User, (user) => user.dashboards, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ownerId' })
  @OneToMany(() => TaskColumn, (column) => column.id)
  columns: TaskColumn[];
}
