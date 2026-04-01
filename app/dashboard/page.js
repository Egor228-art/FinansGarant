"use client";

export const dynamic = 'force-dynamic'

import { useSession, signOut, SessionProvider } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";

function DashboardContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [cards, setCards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && session?.user?.id) {
      fetchAccounts();
      fetchCards();
      fetchTransactions();
    }
  }, [mounted, session]);

  const fetchAccounts = async () => {
    const res = await fetch('/api/accounts');
    const data = await res.json();
    if (data.success) setAccounts(data.accounts);
  };

  const fetchCards = async () => {
    const res = await fetch('/api/cards');
    const data = await res.json();
    if (data.success) setCards(data.cards);
  };

  const fetchTransactions = async () => {
    const res = await fetch('/api/transactions');
    const data = await res.json();
    if (data.success) setTransactions(data.transactions);
  };

  if (status === "loading" || !mounted) {
    return <div style={{ textAlign: "center", padding: "4rem" }}>Загрузка...</div>;
  }

  if (!session) {
    router.push("/");
    return null;
  }

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Добро пожаловать, {session.user.name || session.user.email.split('@')[0]}!</h2>
          <div className="user-email">📧 {session.user.email}</div>
        </div>
        <button onClick={() => signOut({ callbackUrl: "/" })} style={{ background: "#ef4444" }}>
          Выйти
        </button>
      </div>

      <div className="balance-card">
        <p>Общий баланс</p>
        <div className="balance-amount">{totalBalance.toLocaleString()} ₽</div>
        <p>Все счета и карты</p>
      </div>

      <div className="form-tabs" style={{ marginBottom: '2rem', marginTop: '2rem' }}>
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          📊 Обзор
        </button>
        <button className={`tab-btn ${activeTab === 'accounts' ? 'active' : ''}`} onClick={() => setActiveTab('accounts')}>
          💰 Счета ({accounts.length})
        </button>
        <button className={`tab-btn ${activeTab === 'cards' ? 'active' : ''}`} onClick={() => setActiveTab('cards')}>
          💳 Карты ({cards.length})
        </button>
        <button className={`tab-btn ${activeTab === 'transactions' ? 'active' : ''}`} onClick={() => setActiveTab('transactions')}>
          📋 История
        </button>
        <button className={`tab-btn ${activeTab === 'transfer' ? 'active' : ''}`} onClick={() => setActiveTab('transfer')}>
          🔄 Перевод
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid">
          <div className="card">
            <h3>💳 Активные карты</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{cards.filter(c => c.status === 'active').length}</p>
            <button onClick={() => setActiveTab('cards')}>Управлять</button>
          </div>
          <div className="card">
            <h3>💰 Всего счетов</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{accounts.length}</p>
            <button onClick={() => setActiveTab('accounts')}>Детали</button>
          </div>
          <div className="card">
            <h3>📈 Последние операции</h3>
            <p>{transactions.slice(0, 3).length} операций</p>
            <button onClick={() => setActiveTab('transactions')}>Смотреть все</button>
          </div>
        </div>
      )}

      {activeTab === 'accounts' && (
        <div className="grid">
          {accounts.map(account => (
            <div key={account.id} className="card">
              <h3>Счет #{account.account_number.slice(-6)}</h3>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                {account.balance.toLocaleString()} ₽
              </p>
              <p>Валюта: {account.currency}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'cards' && (
        <div>
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3>Заказать новую карту</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const res = await fetch('/api/cards', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cardType: formData.get('cardType') })
              });
              if (res.ok) {
                fetchCards();
                e.target.reset();
              }
            }}>
              <select name="cardType" required>
                <option value="debit">Дебетовая карта</option>
                <option value="credit">Кредитная карта</option>
              </select>
              <button type="submit">Заказать карту</button>
            </form>
          </div>

          <div className="grid">
            {cards.map(card => (
              <div key={card.id} className="card">
                <h3>{card.card_type === 'debit' ? '💳 Дебетовая' : '💎 Кредитная'}</h3>
                <p>**** {card.card_number.slice(-4)}</p>
                <p>Действует до: {new Date(card.expiry_date).toLocaleDateString()}</p>
                <p>Статус: {card.status === 'active' ? 'Активна' : 'Заблокирована'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="transaction-list">
          {transactions.length === 0 ? (
            <div className="card" style={{ textAlign: 'center' }}>
              <p>У вас пока нет операций</p>
            </div>
          ) : (
            transactions.map(tx => (
              <div key={tx.id} className="transaction-item">
                <div>
                  <strong>{tx.description || 'Перевод'}</strong>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {new Date(tx.created_at).toLocaleString()}
                  </div>
                </div>
                <div className={`transaction-amount ${tx.amount > 0 ? 'positive' : 'negative'}`}>
                  {tx.amount > 0 ? '+' : '-'}{Math.abs(tx.amount).toLocaleString()} ₽
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'transfer' && (
        <div className="form-container">
          <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Перевод по номеру счета</h3>
          <form onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const res = await fetch('/api/transactions', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                toAccountNumber: formData.get('toAccount'),
                amount: parseFloat(formData.get('amount')),
                description: formData.get('description')
              })
            });
            if (res.ok) {
              fetchAccounts();
              fetchTransactions();
              e.target.reset();
              alert('Перевод выполнен успешно!');
            } else {
              const error = await res.json();
              alert(error.error);
            }
          }}>
            <input name="toAccount" placeholder="Номер счета получателя" required />
            <input name="amount" type="number" step="0.01" placeholder="Сумма перевода (₽)" required />
            <input name="description" placeholder="Назначение платежа" />
            <button type="submit" style={{ width: '100%' }}>Отправить перевод</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  return (
    <SessionProvider>
      <Suspense fallback={<div style={{ textAlign: "center", padding: "4rem" }}>Загрузка...</div>}>
        <DashboardContent />
      </Suspense>
    </SessionProvider>
  );
}