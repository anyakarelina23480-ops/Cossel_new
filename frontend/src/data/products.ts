import type { ProductGroup } from './categories'

export interface Product {
  id: string | number
  name: string
  brand: string
  category: string
  categoryId: number
  image: string
  type: string[]
  ingredients: string
  description: string
}

export interface Category {
  id: number
  name: string
  group: ProductGroup
}