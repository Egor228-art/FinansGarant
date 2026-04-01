"use client";

export const dynamic = 'force-dynamic'

export default function AboutPage() {
  return (
    <div>
      <div className="page-hero">
        <h1>О банке ФинансГарант</h1>
        <p>Надежность и доверие с 2010 года</p>
      </div>

      <div className="container">
        <div className="grid" style={{ marginBottom: '2rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</div>
            <h3>14 лет на рынке</h3>
            <p>Более 500 000 довольных клиентов по всей России</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⭐</div>
            <h3>4.9 из 5</h3>
            <p>Средняя оценка наших услуг по отзывам клиентов</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
            <h3>5 минут</h3>
            <p>Среднее время открытия счета онлайн</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌍</div>
            <h3>100+ отделений</h3>
            <p>Представительства в 80 городах России</p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>Наша миссия</h2>
          <p>Сделать банковские услуги доступными, понятными и удобными для каждого клиента. Мы стремимся предоставить максимальную выгоду и надежность.</p>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2>Наши ценности</h2>
          <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
            <li style={{ padding: '0.5rem 0', paddingLeft: '1.5rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>✓</span>
              <strong>Честность</strong> — прозрачные условия без скрытых комиссий
            </li>
            <li style={{ padding: '0.5rem 0', paddingLeft: '1.5rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>✓</span>
              <strong>Скорость</strong> — открытие счета за 5 минут, переводы мгновенно
            </li>
            <li style={{ padding: '0.5rem 0', paddingLeft: '1.5rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>✓</span>
              <strong>Надежность</strong> — рейтинг А+ от ведущих агентств
            </li>
            <li style={{ padding: '0.5rem 0', paddingLeft: '1.5rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>✓</span>
              <strong>Доступность</strong> — 100+ отделений и круглосуточная поддержка
            </li>
          </ul>
        </div>

        <div className="card">
          <h2>Наши партнеры</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
            <span style={{ background: 'var(--gray-100)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>Сбербанк</span>
            <span style={{ background: 'var(--gray-100)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>Тинькофф</span>
            <span style={{ background: 'var(--gray-100)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>Альфа-Банк</span>
            <span style={{ background: 'var(--gray-100)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>ВТБ</span>
            <span style={{ background: 'var(--gray-100)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>Газпромбанк</span>
          </div>
        </div>
      </div>
    </div>
  );
}