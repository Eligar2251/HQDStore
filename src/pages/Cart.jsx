import { useCart } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Корзина пуста</h1>
        <p>Добавьте товары из каталога</p>
        <Link to="/catalog" className="go-to-catalog-btn">
          Перейти в каталог
        </Link>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} />
          Назад
        </button>
        <h1>Корзина</h1>
        <button onClick={clearCart} className="clear-cart-btn">
          Очистить корзину
        </button>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img 
              src={item.image} 
              alt={item.name}
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect fill="%23667eea" width="80" height="80"/><text fill="white" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12">HQD</text></svg>'
              }}
            />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-price">{item.price} ₽</p>
            </div>
            <div className="cart-item-quantity">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                <Minus size={16} />
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                <Plus size={16} />
              </button>
            </div>
            <div className="cart-item-total">
              {item.price * item.quantity} ₽
            </div>
            <button onClick={() => removeFromCart(item.id)} className="remove-btn">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Товары ({cart.reduce((c, i) => c + i.quantity, 0)} шт):</span>
          <span>{cartTotal} ₽</span>
        </div>
        <div className="summary-row">
          <span>Доставка:</span>
          <span>Бесплатно</span>
        </div>
        <div className="summary-row total">
          <span>Итого:</span>
          <span>{cartTotal} ₽</span>
        </div>
        <Link to="/checkout" className="checkout-btn">
          Оформить заказ
        </Link>
      </div>
    </div>
  )
}
