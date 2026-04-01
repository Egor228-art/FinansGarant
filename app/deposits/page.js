"use client";

export const dynamic = 'force-dynamic'

export default function DepositsPage() {
  return (
    <div>
      <div className="page-hero">
        <h1>Вклады</h1>
        <p>Выгодные процентные ставки для ваших сбережений</p>
      </div>
      <div className="container">
        <div className="grid">
          <div className="card">
            <h3>📈 Доходный</h3>
            <p>Ставка: до 18% годовых</p>
            <p>Срок: 12 месяцев</p>
            <p>Пополнение: есть</p>
            <button className="btn-outline">Открыть</button>
          </div>
          <div className="card">
            <h3>🏦 Надежный</h3>
            <p>Ставка: до 14% годовых</p>
            <p>Срок: 6 месяцев</p>
            <p>Пополнение: есть</p>
            <button className="btn-outline">Открыть</button>
          </div>
          <div className="card">
            <h3>💎 Премиальный</h3>
            <p>Ставка: до 20% годовых</p>
            <p>Срок: 24 месяца</p>
            <p>Для суммы от 1 000 000 ₽</p>
            <button className="btn-outline">Открыть</button>
          </div>
        </div>
      </div>
    </div>
  );
}