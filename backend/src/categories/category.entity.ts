export type CategoryGroup = 'eyes' | 'face' | 'lips';

export const CATEGORY_GROUPS: CategoryGroup[] = ['eyes', 'face', 'lips'];

export interface Category {
  id: number;
  name: string;
  group: CategoryGroup;
}