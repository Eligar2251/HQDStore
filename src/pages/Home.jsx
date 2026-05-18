import { Link } from 'react-router-dom'
import { ShoppingBag, Zap, Shield, Truck } from 'lucide-react'
import { products } from '../lib/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>HQD SHOP</h1>
          <p>Премиальные электронные сигареты HQD</p>
          <p className="hero-subtitle">Лучшие вкусы • Высокое качество • Быстрая доставка</p>
          <Link to="/catalog" className="hero-btn">
            Смотреть каталог
          </Link>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <Zap size={80} />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <ShoppingBag size={40} />
          <h3>Большой выбор</h3>
          <p>Все популярные модели HQD в наличии</p>
        </div>
        <div className="feature">
          <Shield size={40} />
          <h3>Оригинальная продукция</h3>
          <p>Только сертифицированные товары</p>
        </div>
        <div className="feature">
          <Truck size={40} />
          <h3>Быстрая доставка</h3>
          <p>Доставим в день заказа</p>
        </div>
      </section>

      <section className="featured-products">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link to="/catalog" className="view-all-btn">
          Смотреть весь каталог →
        </Link>
      </section>

      <section className="promo-banner">
        <div className="promo-content">
          <h2>Скидка 10% на первый заказ!</h2>
          <p>Используйте промокод: <strong>HQD10</strong></p>
        </div>
      </section>
    </div>
  )
}
