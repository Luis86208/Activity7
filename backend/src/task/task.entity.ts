import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  column: string;

  @Column()
  status: string;

  @Column({ default: '0%' })
  progress: string;

  @Column({ type: 'text', nullable: true })
  due: string | null; // <-- allow null so TS is happy
}
