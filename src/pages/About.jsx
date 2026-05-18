import { Zap, Shield, Award } from 'lucide-react'

export default function About() {
  return (
    <div className="about">
      <h1>О компании HQD SHOP</h1>
      
      <section className="about-hero">
        <p className="lead">
          Мы — официальный дистрибьютор продукции HQD в России. 
          Наша миссия — предоставить клиентам только оригинальную продукцию высшего качества.
        </p>
      </section>

      <section className="about-values">
        <div className="value-card">
          <Zap size={48} />
          <h2>Качество</h2>
          <p>Вся продукция сертифицирована и проходит строгий контроль качества</p>
        </div>
        <div className="value-card">
          <Shield size={48} />
          <h2>Безопасность</h2>
          <p>Используем только безопасные материалы и современные технологии</p>
        </div>
        <div className="value-card">
          <Award size={48} />
          <h2>Надежность</h2>
          <p>Работаем на рынке с 2018 года и имеем тысячи довольных клиентов</p>
        </div>
      </section>

      <section className="about-story">
        <h2>Наша история</h2>
        <p>
          Компания HQD была основана в 2015 году и быстро стала одним из лидеров рынка электронных сигарет. 
          Мы начали свой путь с небольшого магазина, а сегодня представляем продукцию в более чем 20 городах России.
        </p>
        <p>
          Наша команда состоит из профессионалов, которые любят свое дело и готовы помочь каждому клиенту 
          найти идеальный продукт. Мы постоянно расширяем ассортимент и следим за новинками индустрии.
        </p>
      </section>

      <section className="about-stats">
        <div className="stat">
          <span className="stat-number">50,000+</span>
          <span className="stat-label">Довольных клиентов</span>
        </div>
        <div className="stat">
          <span className="stat-number">20+</span>
          <span className="stat-label">Городов присутствия</span>
        </div>
        <div className="stat">
          <span className="stat-number">100+</span>
          <span className="stat-label">Моделей продукции</span>
        </div>
        <div className="stat">
          <span className="stat-number">5 лет</span>
          <span className="stat-label">Успешной работы</span>
        </div>
      </section>

      <section className="about-guarantee">
        <h2>Наши гарантии</h2>
        <ul>
          <li>✓ Только оригинальная продукция HQD</li>
          <li>✓ Сертификаты качества на все товары</li>
          <li>✓ Гарантия возврата денег в течение 14 дней</li>
          <li>✓ Быстрая доставка по всей России</li>
          <li>✓ Профессиональная консультация специалистов</li>
          <li>✓ Бонусная программа для постоянных клиентов</li>
        </ul>
      </section>
    </div>
  )
}
