import { useEffect, useState } from 'react'
import type { Product } from '../data/products'
import ProductList from '../components/ProductList'
import AddProductForm from '../components/AddProductForm'
import { productGroups, groupLabels, getGroup, type ProductGroup } from '../data/categories'
import { API_URL } from '../data/config'
import { featureOptions } from '../data/features'

type SortOption = 'default' | 'name-asc' | 'name-desc' | 'brand-asc'

const sortLabels: Record<SortOption, string> = {
  default: 'Без сортировки',
  'name-asc': 'Название: А–Я',
  'name-desc': 'Название: Я–А',
  'brand-asc': 'Бренд: А–Я',
}

function Catalog() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [feature, setFeature] = useState('')
  const [sort, setSort] = useState<SortOption>('default')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem('isAdmin') === 'true'
  )

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Не удалось загрузить товары')
        }

        const data: Product[] = await response.json()
        setProducts(data)
      } catch {
        setError('Ошибка загрузки товаров. Проверьте работу сервера.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const brands = [...new Set(products.map((product) => product.brand))].sort(
    (a, b) => a.localeCompare(b, 'ru')
  )
  const group = getGroup(category)
  const featureChoices = group ? featureOptions[group] : []

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase()

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query)

    const matchesCategory = category === '' || product.category === category
    const matchesBrand = brand === '' || product.brand === brand
    const matchesFeature = feature === '' || product.type.includes(feature)

    return matchesSearch && matchesCategory && matchesBrand && matchesFeature
  })

  const visibleProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case 'name-asc':
        return a.name.localeCompare(b.name, 'ru')
      case 'name-desc':
        return b.name.localeCompare(a.name, 'ru')
      case 'brand-asc':
        return a.brand.localeCompare(b.brand, 'ru')
      default:
        return 0
    }
  })

  const hasChanges =
    search !== '' ||
    category !== '' ||
    brand !== '' ||
    feature !== '' ||
    sort !== 'default'

  function resetFilters(): void {
    setSearch('')
    setCategory('')
    setBrand('')
    setFeature('')
    setSort('default')
  }

  return (
    <main className="catalog">
      <h1>Каталог</h1>

      {showForm && (
        <AddProductForm
          onProductAdded={(newProduct) => {
            setProducts((prevProducts) => [...prevProducts, newProduct])
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
      {isAdmin && (
        <div className="admin-actions">
          <button type="button" onClick={() => setShowForm(true)}>
            Добавить товар
          </button>

          <button
            type="button"
            onClick={() => {
              localStorage.removeItem('isAdmin')
              setIsAdmin(false)
              setShowForm(false)
            }}
          >
            Выйти из режима администратора
          </button>
        </div>
      )}

      <div className="filters">
        <input
          type="text"
          placeholder="Поиск"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          value={category}
          onChange={(event) => {
            setCategory(event.target.value)
          setFeature('')
          }}
        >
          <option value="">Все категории</option>

          {(Object.keys(productGroups) as ProductGroup[]).map((group) => (
            <optgroup key={group} label={groupLabels[group]}>
              {productGroups[group].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <select value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="">Все бренды</option>
          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={feature}
          onChange={(event) => setFeature(event.target.value)}
          disabled={!group}
        >
          <option value="">
            {group ? 'Все особенности' : 'Сначала выберите категорию'}
          </option>
          {featureChoices.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortOption)}
        >
          {(Object.keys(sortLabels) as SortOption[]).map((option) => (
            <option key={option} value={option}>
              {sortLabels[option]}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="filters-reset"
          onClick={resetFilters}
          disabled={!hasChanges}
        >
          Сбросить
        </button>
      </div>

      {!loading && !error && (
        <p className="results-count">
          Найдено товаров: {visibleProducts.length} из {products.length}
        </p>
      )}

      {loading ? (
        <p>Загрузка товаров...</p>
      ) : error ? (
        <p>{error}</p>
      ) : visibleProducts.length > 0 ? (
        <ProductList products={visibleProducts} />
      ) : (
        <p>По вашему запросу ничего не найдено</p>
      )}
    </main>
  )
}

export default Catalog