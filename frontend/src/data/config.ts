const apiBaseUrl: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export const API_URL = `${apiBaseUrl}/products`
export const CATEGORIES_URL = `${apiBaseUrl}/categories`