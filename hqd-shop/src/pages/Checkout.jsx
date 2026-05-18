import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CreditCard, CheckCircle } from 'lucide-react'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, cartTotal, clearCart } = useCart()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Имитация обработки платежа
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setOrderComplete(true)
    clearCart()
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="checkout-empty">
        <h1>Корзина пуста</h1>
        <p>Добавьте товары перед оформлением заказа</p>
        <Link to="/catalog" className="go-to-catalog-btn">
          Перейти в каталог
        </Link>
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="order-complete">
        <CheckCircle size={80} className="success-icon" />
        <h1>Заказ успешно оформлен!</h1>
        <p>Номер вашего заказа: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
        <p>Менеджер свяжется с вами в ближайшее время</p>
        <Link to="/" className="home-btn">
          На главную
        </Link>
      </div>
    )
  }

  return (
    <div className="checkout">
      <h1>Оформление заказа</h1>
      
      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-section">
            <h2>Контактная информация</h2>
            <div className="form-group">
              <label>ФИО *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Иванов Иван Иванович"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@mail.ru"
                />
              </div>
              <div className="form-group">
                <label>Телефон *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+7 (999) 000-00-00"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Адрес доставки *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Город, улица, дом, квартира"
                rows="3"
              />
            </div>
          </div>

          <div className="form-section">
            <h2><CreditCard size={20} /> Оплата картой</h2>
            <div className="form-group">
              <label>Номер карты *</label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                required
                placeholder="0000 0000 0000 0000"
                maxLength="19"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Срок действия *</label>
                <input
                  type="text"
                  name="cardExpiry"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  required
                  placeholder="MM/YY"
                  maxLength="5"
                />
              </div>
              <div className="form-group">
                <label>CVV *</label>
                <input
                  type="text"
                  name="cardCvv"
                  value={formData.cardCvv}
                  onChange={handleChange}
                  required
                  placeholder="123"
                  maxLength="3"
                />
              </div>
            </div>
            <p className="payment-note">
              🔒 Это тестовая оплата. Реальные деньги не списываются.
            </p>
          </div>

          <button type="submit" className="pay-btn" disabled={isProcessing}>
            {isProcessing ? 'Обработка...' : `Оплатить ${cartTotal} ₽`}
          </button>
        </form>

        <div className="order-summary">
          <h2>Ваш заказ</h2>
          <div className="order-items">
            {cart.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name} x{item.quantity}</span>
                <span>{item.price * item.quantity} ₽</span>
              </div>
            ))}
          </div>
          <div className="order-total">
            <span>Итого:</span>
            <span>{cartTotal} ₽</span>
          </div>
        </div>
      </div>
    </div>
  )
}
