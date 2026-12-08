const apiBaseUrl: string = import.meta.env.VITE_API_URL

if (!apiBaseUrl) {
  throw new Error('Не задан адрес API: переменная окружения VITE_API_URL')
}

export const API_URL = `${apiBaseUrl}/products`
export const CATEGORIES_URL = `${apiBaseUrl}/categories`