"use client";

export const dynamic = 'force-dynamic'

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function CardsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [cards, setCards] = useState([]);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
    if (session) {
      fetch('/api/cards').then(res => res.json()).then(data => {
        if (data.success) setCards(data.cards);
      });
    }
  }, [session, status, router]);

  if (status === "loading") return <div style={{ padding: "4rem", textAlign: "center" }}>Загрузка...</div>;

  return (
    <div>
      <div className="page-hero">
        <h1>Мои карты</h1>
        <p>Управляйте своими банковскими картами</p>
      </div>
      <div className="container">
        <div className="grid">
          {cards.map(card => (
            <div key={card.id} className="card">
              <h3>{card.card_type === 'debit' ? '💳 Дебетовая карта' : '💎 Кредитная карта'}</h3>
              <p>**** {card.card_number.slice(-4)}</p>
              <p>Действует до: {new Date(card.expiry_date).toLocaleDateString()}</p>
              <p>Статус: {card.status === 'active' ? 'Активна' : 'Заблокирована'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}