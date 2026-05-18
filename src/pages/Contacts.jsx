import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Contacts() {
  return (
    <div className="contacts">
      <h1>Контакты</h1>
      
      <div className="contacts-container">
        <div className="contact-info">
          <h2>Свяжитесь с нами</h2>
          
          <div className="contact-item">
            <Phone size={24} />
            <div>
              <h3>Телефон</h3>
              <p>+7 (999) 123-45-67</p>
              <p>+7 (495) 000-00-00</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail size={24} />
            <div>
              <h3>Email</h3>
              <p>info@hqdshop.ru</p>
              <p>support@hqdshop.ru</p>
            </div>
          </div>

          <div className="contact-item">
            <MapPin size={24} />
            <div>
              <h3>Адрес</h3>
              <p>г. Москва, ул. Примерная, д. 10</p>
              <p>м. Тверская</p>
            </div>
          </div>

          <div className="contact-item">
            <Clock size={24} />
            <div>
              <h3>Режим работы</h3>
              <p>Пн-Пт: 10:00 - 20:00</p>
              <p>Сб-Вс: 11:00 - 18:00</p>
            </div>
          </div>
        </div>

        <div className="contact-map">
          <div className="map-placeholder">
            <MapPin size={60} />
            <p>Карта загружается...</p>
            <span>г. Москва, ул. Примерная, д. 10</span>
          </div>
        </div>
      </div>

      <div className="faq-section">
        <h2>Частые вопросы</h2>
        <div className="faq-item">
          <h3>Как оформить заказ?</h3>
          <p>Добавьте товары в корзину и оформите заказ через форму на сайте.</p>
        </div>
        <div className="faq-item">
          <h3>Какие способы оплаты доступны?</h3>
          <p>Мы принимаем банковские карты, наличные при получении и онлайн-оплату.</p>
        </div>
        <div className="faq-item">
          <h3>Есть ли доставка?</h3>
          <p>Да, мы доставляем заказы по всей России. Доставка от 5000₽ бесплатная.</p>
        </div>
        <div className="faq-item">
          <h3>Можно ли вернуть товар?</h3>
          <p>Возврат возможен в течение 14 дней при сохранении товарного вида.</p>
        </div>
      </div>
    </div>
  )
}
