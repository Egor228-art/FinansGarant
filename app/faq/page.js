"use client";

export const dynamic = 'force-dynamic'

import { useState } from 'react'

const faqs = [
  {
    question: 'Как открыть счет в банке онлайн?',
    answer: 'Открыть счет очень просто: зарегистрируйтесь в личном кабинете, подтвердите личность через Госуслуги, и счет будет открыт в течение 5 минут. Вам придет уведомление на email с реквизитами.'
  },
  {
    question: 'Какие документы нужны для получения кредита?',
    answer: 'Для получения кредита необходимы: паспорт РФ, второй документ (СНИЛС, ИНН, загранпаспорт), справка о доходах за последние 6 месяцев. Для пенсионеров — пенсионное удостоверение.'
  },
  {
    question: 'Как заблокировать карту при потере?',
    answer: 'Заблокировать карту можно в мобильном приложении, через интернет-банк или по телефону горячей линии 8-800-555-35-35. После блокировки закажите перевыпуск карты.'
  },
  {
    question: 'Сколько времени занимает перевод между счетами?',
    answer: 'Переводы между счетами внутри банка проходят мгновенно. Переводы в другие банки по России занимают от 1 минуты до 1 часа в зависимости от суммы и времени операции.'
  },
  {
    question: 'Как получить кэшбэк по карте?',
    answer: 'Кэшбэк начисляется автоматически в течение 5 дней после окончания отчетного периода. Вы можете выбрать категории повышенного кэшбэка в мобильном приложении.'
  },
  {
    question: 'Можно ли досрочно закрыть кредит?',
    answer: 'Да, вы можете досрочно погасить кредит полностью или частично без комиссии и штрафов. Для этого достаточно внести сумму через приложение или обратиться в отделение.'
  },
  {
    question: 'Какие проценты по вкладам?',
    answer: 'Ставки по вкладам зависят от суммы, срока и типа вклада. Актуальные ставки: от 12% до 18% годовых. Действуют специальные предложения для новых клиентов.'
  },
  {
    question: 'Как изменить лимиты по карте?',
    answer: 'Изменить лимиты можно в мобильном приложении в разделе "Безопасность" или через службу поддержки. Для повышения лимита может потребоваться подтверждение дохода.'
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div>
      <div className="page-hero">
        <h1>Часто задаваемые вопросы</h1>
        <p>Ответы на самые популярные вопросы о банковских услугах</p>
      </div>

      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{ background: 'white', borderRadius: '1rem', marginBottom: '1rem', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <div 
                style={{ padding: '1.5rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '600' }}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{openIndex === index ? '−' : '+'}</span>
              </div>
              {openIndex === index && (
                <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--gray-600)', lineHeight: '1.6', borderTop: '1px solid var(--gray-200)' }}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h3>Не нашли ответ?</h3>
          <p style={{ marginBottom: '1rem' }}>Свяжитесь с нашей службой поддержки</p>
          <button className="btn" onClick={() => window.location.href = '/contacts'}>
            Задать вопрос
          </button>
        </div>
      </div>
    </div>
  );
}