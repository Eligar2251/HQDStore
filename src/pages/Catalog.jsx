import { useState } from 'react'
import { products } from '../lib/products'
import ProductCard from '../components/ProductCard'
import { Filter } from 'lucide-react'

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState('Все')
  
  const categories = ['Все', ...new Set(products.map(p => p.category))]
  
  const filteredProducts = selectedCategory === 'Все'
    ? products
    : products.filter(p => p.category === selectedCategory)

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Каталог товаров</h1>
        <p>Выберите категорию и найдите свой идеальный вкус</p>
      </div>

      <div className="catalog-filters">
        <Filter size={20} />
        <span>Категории:</span>
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>Товары в этой категории не найдены</p>
        </div>
      )}
    </div>
  )
}
