import { Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { CategoryGroup } from '../categories/category.entity';

@Entity('features')
@Unique(['name', 'group'])
export class Feature {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50 })
  name!: string;

  @Column({ name: 'group_code', type: 'varchar', length: 10 })
  group!: CategoryGroup;
}