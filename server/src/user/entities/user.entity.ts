import { Dashboard } from 'src/dashboard/entities/dashboard.entity';
import { Member } from 'src/member/entities/member.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  name: string;
  @Column({ unique: true })
  email: string;
  @Column({ nullable: true })
  avatarUrl?: string;
  @Column({ nullable: true })
  refreshToken?: string;
  @Column({ nullable: true })
  tokenExpires?: Date;
  @OneToMany(() => Dashboard, (dashboard) => dashboard.owner)
  dashboards: Dashboard[];
  @OneToMany(() => Member, (member) => member.user)
  memberships: Member[];
}
