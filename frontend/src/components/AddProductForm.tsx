import { useState } from 'react'
import type { Product } from '../data/products'
import { API_URL } from '../data/config'
import {
  productGroups,
  groupLabels,
  getGroup,
  type ProductGroup,
} from '../data/categories'
import { featureOptions, brandOptions } from '../data/features'
import { useCategories } from '../hooks/useCategories'

interface AddProductFormProps {
  onProductAdded: (product: Product) => void
  onCancel: () => void
}

function AddProductForm({ onProductAdded, onCancel }: AddProductFormProps) {
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('')
  const [image, setImage] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [ingredients, setIngredients] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const group = getGroup(category)
  const { categories } = useCategories()

  function toggleFeature(value: string): void {
    setFeatures((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    )
  }

  function handleCategoryChange(value: string): void {
    setCategory(value)
    setFeatures([]) 
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (
      !name.trim() ||
      !brand.trim() ||
      !category.trim() ||
      !image.trim() ||
      !ingredients.trim() ||
      !description.trim() ||
      features.length === 0
    ) {
      setError('Заполните все обязательные поля')
      return
    }
    const selectedCategory = categories.find((item) => item.name === category)

    if (!selectedCategory) {
      setError('Не удалось определить категорию. Проверьте работу сервера.')
      return
    }
    const newProduct = {
      name: name.trim(),
      brand: brand.trim(),
      categoryId: selectedCategory.id,
      image: image.trim(),
      type: features,
      ingredients: ingredients.trim(),
      description: description.trim(),
    }

    try {
      setLoading(true)

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      })

      if (!response.ok) {
        throw new Error('Не удалось добавить товар')
      }

      const createdProduct: Product = await response.json()
      onProductAdded(createdProduct)
    } catch {
      setError('Ошибка добавления товара. Проверьте работу сервера.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>Добавление товара</h2>

      <label htmlFor="product-name">Название:</label>
      <input
        id="product-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="product-brand">Бренд:</label>
      <select
        id="product-brand"
        value={brand}
        onChange={(event) => setBrand(event.target.value)}
        required
      >
        <option value="" disabled>
          Выберите бренд
        </option>
        {brandOptions.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label htmlFor="product-category">Категория:</label>
      <select
        id="product-category"
        value={category}
        onChange={(event) => handleCategoryChange(event.target.value)}
        required
      >
        <option value="" disabled>
          Выберите категорию
        </option>

        {(Object.keys(productGroups) as ProductGroup[]).map((item) => (
          <optgroup key={item} label={groupLabels[item]}>
            {productGroups[item].map((categoryName) => (
              <option key={categoryName} value={categoryName}>
                {categoryName}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      <label htmlFor="product-image">Путь к изображению:</label>
      <input
        id="product-image"
        value={image}
        onChange={(event) => setImage(event.target.value)}
        placeholder="/src/assets/images/example.jpg"
        required
      />

      <fieldset>
        <legend>Особенности:</legend>
        {group ? (
          featureOptions[group].map((option) => (
            <label key={option.value}>
              <input
                type="checkbox"
                checked={features.includes(option.value)}
                onChange={() => toggleFeature(option.value)}
              />
              {option.label}
            </label>
          ))
        ) : (
          <span>Сначала выберите категорию</span>
        )}
      </fieldset>

      <label htmlFor="product-ingredients">Состав:</label>
      <textarea
        id="product-ingredients"
        value={ingredients}
        onChange={(event) => setIngredients(event.target.value)}
        required
      />

      <label htmlFor="product-description">Описание:</label>
      <textarea
        id="product-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      />

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Добавление...' : 'Готово'}
      </button>

      <button type="button" onClick={onCancel}>
        Отмена
      </button>
    </form>
  )
}

export default AddProductForm