import type { ProductGroup } from './categories'

export interface FeatureOption {
  value: string
  label: string
}

export const featureOptions: Record<ProductGroup, FeatureOption[]> = {
  eyes: [
    { value: 'чувствительные', label: 'Чувствительные' },
    { value: 'нормальные', label: 'Не чувствительные' },
  ],
  face: [
    { value: 'сухая', label: 'Сухая' },
    { value: 'жирная', label: 'Жирная' },
    { value: 'нормальная', label: 'Нормальная' },
    { value: 'комбинированная', label: 'Комбинированная' },
  ],
  lips: [
    { value: 'сухие', label: 'Сухие' },
    { value: 'нормальные', label: 'Нормальные' },
    { value: 'увлажнённые', label: 'Увлажнённые' },
  ],
}

// Бренды для выбора в админке. Добавляйте свои.
export const brandOptions: string[] = [
  'Catrice',
  'Divage',
  'Essence',
  'Eveline',
  'Influence Beauty',
  'Love Generation',
  "L'Oréal Paris",
  'Luxvisage',
  'Maybelline New York',
  'Relouis',
  'Stellary',
  'Vivienne Sabo',
]