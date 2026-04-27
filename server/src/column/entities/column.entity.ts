import { Card } from 'src/card/entities/card.entity';
import { Dashboard } from 'src/dashboard/entities/dashboard.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('columns')
export class TaskColumn {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  title: string;

  @Column()
  position: number;

  @ManyToOne(() => Dashboard, (dashboard) => dashboard.columns, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'dashboardId' })
  dashboard: Dashboard;
  @OneToMany(() => Card, (card) => card.id)
  cards: Card[];
}
