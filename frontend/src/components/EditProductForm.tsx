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

interface EditProductFormProps {
  product: Product
  onProductUpdated: (product: Product) => void
  onCancel: () => void
}

function EditProductForm({
  product,
  onProductUpdated,
  onCancel,
}: EditProductFormProps) {
  const [name, setName] = useState(product.name)
  const [brand, setBrand] = useState(product.brand)
  const [category, setCategory] = useState(product.category)
  const [description, setDescription] = useState(product.description)
  const [ingredients, setIngredients] = useState(product.ingredients)
  const [image, setImage] = useState(product.image)
  const [features, setFeatures] = useState<string[]>(product.type)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const group = getGroup(category)
  const { categories } = useCategories()
  const brandChoices = brandOptions.includes(product.brand)
    ? brandOptions
    : [product.brand, ...brandOptions]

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
      !description.trim() ||
      !ingredients.trim() ||
      !image.trim() ||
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
    try {
      setLoading(true)

      const response = await fetch(`${API_URL}/${product.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          brand: brand.trim(),
          categoryId: selectedCategory.id,
          description: description.trim(),
          ingredients: ingredients.trim(),
          image: image.trim(),
          type: features,
        }),
      })

      if (!response.ok) {
        throw new Error('Не удалось изменить товар')
      }

      const updatedProduct: Product = await response.json()
      onProductUpdated(updatedProduct)
    } catch {
      setError('Ошибка изменения товара')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>Редактирование товара</h2>

      <label htmlFor="edit-name">Название:</label>
      <input
        id="edit-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="edit-brand">Бренд:</label>
      <select
        id="edit-brand"
        value={brand}
        onChange={(event) => setBrand(event.target.value)}
        required
      >
        {brandChoices.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label htmlFor="edit-category">Категория:</label>
      <select
        id="edit-category"
        value={category}
        onChange={(event) => handleCategoryChange(event.target.value)}
        required
      >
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

      <label htmlFor="edit-description">Описание:</label>
      <textarea
        id="edit-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      />

      <label htmlFor="edit-ingredients">Состав:</label>
      <textarea
        id="edit-ingredients"
        value={ingredients}
        onChange={(event) => setIngredients(event.target.value)}
        required
      />

      <label htmlFor="edit-image">Путь к изображению:</label>
      <input
        id="edit-image"
        value={image}
        onChange={(event) => setImage(event.target.value)}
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

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Сохранение...' : 'Сохранить изменения'}
      </button>

      <button type="button" onClick={onCancel}>
        Отмена
      </button>
    </form>
  )
}

export default EditProductForm