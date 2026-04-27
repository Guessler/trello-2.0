import { TaskColumn } from 'src/column/entities/column.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Card {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ default: false })
  isDone: boolean;

  @Column()
  position: number;

  @ManyToOne(() => TaskColumn, (column) => column.cards, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'columnId' })
  column: TaskColumn;
}
