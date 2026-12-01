import type { CategoryGroup } from './category.entity';

export const FEATURES_BY_GROUP: Record<CategoryGroup, string[]> = {
  eyes: ['чувствительные', 'нормальные'],
  face: ['сухая', 'жирная', 'нормальная', 'комбинированная'],
  lips: ['сухие', 'нормальные', 'увлажнённые'],
};