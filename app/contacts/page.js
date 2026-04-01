"use client";

export const dynamic = 'force-dynamic'

export default function ContactsPage() {
  return (
    <div>
      <div className="page-hero">
        <h1>Контакты</h1>
        <p>Свяжитесь с нами любым удобным способом</p>
      </div>

      <div className="container">
        <div className="grid">
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📞</div>
            <h3>Телефон горячей линии</h3>
            <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>8-800-555-35-35</p>
            <p>Бесплатно по России</p>
            <p>Круглосуточно, без выходных</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✉️</div>
            <h3>Email</h3>
            <p>info@finansgarant.ru</p>
            <p>support@finansgarant.ru</p>
            <p>Ответ в течение 24 часов</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💬</div>
            <h3>Мессенджеры</h3>
            <p>Telegram: @finansgarant</p>
            <p>WhatsApp: +7-999-123-45-67</p>
            <p>Viber: +7-999-123-45-67</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
            <h3>Головной офис</h3>
            <p>г. Москва, ул. Банковская, д. 10</p>
            <p>м. Динамо, выход к ТЦ</p>
            <p>Пн-Пт: 10:00-19:00</p>
          </div>
        </div>

        <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <h3>Реквизиты банка</h3>
          <div style={{ marginTop: '1rem', textAlign: 'left', maxWidth: '400px', margin: '1rem auto' }}>
            <p><strong>БИК:</strong> 044525987</p>
            <p><strong>ИНН:</strong> 7701234567</p>
            <p><strong>КПП:</strong> 770101001</p>
            <p><strong>ОГРН:</strong> 1027700123456</p>
            <p><strong>Корр. счет:</strong> 30101810400000000987</p>
          </div>
        </div>
      </div>
    </div>
  );
}