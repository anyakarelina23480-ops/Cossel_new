import { useEffect, useState } from 'react'
import { CATEGORIES_URL } from '../data/config'
import type { Category } from '../data/products'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(CATEGORIES_URL)

        if (!response.ok) {
          throw new Error('Не удалось загрузить категории')
        }

        const data: Category[] = await response.json()
        setCategories(data)
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error)
      }
    }

    void loadCategories()
  }, [])

  return { categories }
}