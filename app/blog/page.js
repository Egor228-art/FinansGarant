"use client";

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import Link from 'next/link'

const articles = [
  {
    id: 1,
    title: 'Как открыть вклад с максимальной выгодой?',
    excerpt: 'Советы по выбору лучшего вклада и секреты высокой доходности',
    date: '01 апреля 2024',
    category: 'Советы',
    image: '📈'
  },
  {
    id: 2,
    title: 'Новые условия по кредитным картам',
    excerpt: 'Узнайте о выгодных предложениях и льготном периоде до 120 дней',
    date: '28 марта 2024',
    category: 'Новости',
    image: '💳'
  },
  {
    id: 3,
    title: 'Как защитить свои сбережения от инфляции',
    excerpt: 'Эффективные способы сохранения и приумножения капитала',
    date: '25 марта 2024',
    category: 'Советы',
    image: '🛡️'
  },
  {
    id: 4,
    title: 'Курс валют на сегодня: прогноз аналитиков',
    excerpt: 'Актуальные курсы и прогнозы на ближайшие недели',
    date: '20 марта 2024',
    category: 'Аналитика',
    image: '💱'
  },
  {
    id: 5,
    title: 'Как оформить кредит онлайн за 5 минут',
    excerpt: 'Пошаговая инструкция по оформлению кредита в мобильном приложении',
    date: '15 марта 2024',
    category: 'Инструкции',
    image: '📱'
  },
  {
    id: 6,
    title: 'Способы оплаты коммунальных услуг без комиссии',
    excerpt: 'Все доступные способы оплаты ЖКХ с кэшбэком',
    date: '10 марта 2024',
    category: 'Информация',
    image: '🏠'
  }
]

export default function BlogPage() {
  const [filter, setFilter] = useState('all')
  const categories = ['all', ...new Set(articles.map(a => a.category))]

  const filteredArticles = filter === 'all' 
    ? articles 
    : articles.filter(a => a.category === filter)

  return (
    <div>
      <div className="page-hero">
        <h1>Новости и статьи</h1>
        <p>Будьте в курсе последних новостей банковского сектора</p>
      </div>

      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn`}
              style={{
                background: filter === cat ? 'var(--primary)' : 'var(--gray-200)',
                color: filter === cat ? 'white' : 'var(--gray-600)',
                padding: '0.5rem 1rem',
                borderRadius: '2rem',
                cursor: 'pointer'
              }}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'Все' : cat}
            </button>
          ))}
        </div>

        <div className="grid">
          {filteredArticles.map(article => (
            <Link href={`/blog/${article.id}`} key={article.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>{article.image}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--primary)' }}>{article.category}</span>
                  <span style={{ color: 'var(--gray-600)' }}>{article.date}</span>
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>{article.title}</h3>
                <p style={{ color: 'var(--gray-600)', marginBottom: '1rem', flex: 1 }}>{article.excerpt}</p>
                <span style={{ color: 'var(--primary)', fontWeight: '500' }}>Читать далее →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}