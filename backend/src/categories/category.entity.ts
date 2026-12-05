import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type CategoryGroup = 'eyes' | 'face' | 'lips';

export const CATEGORY_GROUPS: CategoryGroup[] = ['eyes', 'face', 'lips'];

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  name!: string;

 
  @Column({ name: 'group_code', type: 'varchar', length: 10 })
  group!: CategoryGroup;
}