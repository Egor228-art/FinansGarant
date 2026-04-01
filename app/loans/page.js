"use client";

export const dynamic = 'force-dynamic'

export default function LoansPage() {
  return (
    <div>
      <div className="page-hero">
        <h1>Кредиты</h1>
        <p>Выберите лучший кредит для своих целей</p>
      </div>
      <div className="container">
        <div className="grid">
          <div className="card">
            <h3>💰 Кредит наличными</h3>
            <p>Ставка от 5.9% годовых</p>
            <p>Сумма до 5 000 000 ₽</p>
            <p>Срок до 7 лет</p>
            <button className="btn-outline">Оставить заявку</button>
          </div>
          <div className="card">
            <h3>🏠 Ипотека</h3>
            <p>Ставка от 6.5% годовых</p>
            <p>Сумма до 30 000 000 ₽</p>
            <p>Срок до 30 лет</p>
            <button className="btn-outline">Рассчитать</button>
          </div>
          <div className="card">
            <h3>🚗 Автокредит</h3>
            <p>Ставка от 7.9% годовых</p>
            <p>Сумма до 3 000 000 ₽</p>
            <p>Срок до 5 лет</p>
            <button className="btn-outline">Оформить</button>
          </div>
        </div>
      </div>
    </div>
  );
}