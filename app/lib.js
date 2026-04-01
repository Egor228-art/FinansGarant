import { sql } from '@vercel/postgres';
import bcrypt from 'bcryptjs';

// Используем правильную переменную окружения
const connectionString = process.env.POSTGRES_URL_FINANS || process.env.POSTGRES_URL;

if (!connectionString) {
  console.error('❌ Нет строки подключения к базе данных');
}

// Создаем клиент с явной строкой подключения
const sqlClient = connectionString ? require('@vercel/postgres').sql : sql;

// Инициализация таблиц
export async function initTables() {
  try {
    const client = connectionString ? require('@vercel/postgres').sql : sql;
    
    await client`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100),
        phone VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await client`
      CREATE TABLE IF NOT EXISTS accounts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        account_number VARCHAR(50) UNIQUE NOT NULL,
        balance DECIMAL(15,2) DEFAULT 0,
        currency VARCHAR(3) DEFAULT 'RUB',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await client`
      CREATE TABLE IF NOT EXISTS cards (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        card_number VARCHAR(16) UNIQUE NOT NULL,
        card_type VARCHAR(20) NOT NULL,
        expiry_date DATE NOT NULL,
        cvv VARCHAR(3) NOT NULL,
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await client`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        from_account_id INTEGER REFERENCES accounts(id),
        to_account_id INTEGER REFERENCES accounts(id),
        amount DECIMAL(15,2) NOT NULL,
        description TEXT,
        status VARCHAR(20) DEFAULT 'completed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    console.log('✅ Все таблицы банка созданы/проверены');
  } catch (error) {
    console.error('❌ Ошибка при создании таблиц:', error.message);
  }
}

// Функция для получения sql клиента
function getSqlClient() {
  if (connectionString) {
    const { sql } = require('@vercel/postgres');
    return sql;
  }
  return sql;
}

// Пользователи
export async function getUserByEmail(email) {
  try {
    const client = getSqlClient();
    const { rows } = await client`SELECT * FROM users WHERE email = ${email}`;
    return rows[0];
  } catch (error) {
    console.error('Ошибка поиска:', error.message);
    return null;
  }
}

export async function createUser(email, password, name, phone = '') {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const client = getSqlClient();
    
    const { rows } = await client`
      INSERT INTO users (email, password, name, phone)
      VALUES (${email}, ${hashedPassword}, ${name}, ${phone})
      RETURNING id, email, name
    `;
    
    // Создаем основной счет
    const accountNumber = `40817${Date.now()}${Math.floor(Math.random() * 10000)}`;
    await client`
      INSERT INTO accounts (user_id, account_number, balance)
      VALUES (${rows[0].id}, ${accountNumber}, 10000)
    `;
    
    return rows[0];
  } catch (error) {
    console.error('Ошибка создания:', error.message);
    throw error;
  }
}

// Счета
export async function getUserAccounts(userId) {
  try {
    const client = getSqlClient();
    const { rows } = await client`
      SELECT * FROM accounts 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC
    `;
    return rows;
  } catch (error) {
    console.error('Ошибка получения счетов:', error.message);
    return [];
  }
}

// Карты
export async function getUserCards(userId) {
  try {
    const client = getSqlClient();
    const { rows } = await client`
      SELECT * FROM cards 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC
    `;
    return rows;
  } catch (error) {
    console.error('Ошибка получения карт:', error.message);
    return [];
  }
}

export async function createCard(userId, cardType) {
  try {
    let cardNumber = '4';
    for (let i = 0; i < 15; i++) {
      cardNumber += Math.floor(Math.random() * 10);
    }
    
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 4);
    const cvv = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
    const client = getSqlClient();
    const { rows } = await client`
      INSERT INTO cards (user_id, card_number, card_type, expiry_date, cvv)
      VALUES (${userId}, ${cardNumber}, ${cardType}, ${expiryDate.toISOString().split('T')[0]}, ${cvv})
      RETURNING *
    `;
    return rows[0];
  } catch (error) {
    console.error('Ошибка создания карты:', error.message);
    throw error;
  }
}

// Транзакции
export async function getUserTransactions(userId) {
  try {
    const client = getSqlClient();
    const { rows } = await client`
      SELECT t.*, 
             a.account_number as from_account_number,
             a2.account_number as to_account_number
      FROM transactions t
      LEFT JOIN accounts a ON t.from_account_id = a.id
      LEFT JOIN accounts a2 ON t.to_account_id = a2.id
      WHERE a.user_id = ${userId} OR a2.user_id = ${userId}
      ORDER BY t.created_at DESC
      LIMIT 50
    `;
    return rows;
  } catch (error) {
    console.error('Ошибка получения транзакций:', error.message);
    return [];
  }
}

export async function createTransaction(fromAccountId, toAccountNumber, amount, description = '') {
  try {
    const client = getSqlClient();
    
    // Находим счет получателя
    const toAccount = await client`
      SELECT id, user_id FROM accounts WHERE account_number = ${toAccountNumber}
    `;
    
    if (toAccount.rows.length === 0) {
      throw new Error('Счет получателя не найден');
    }
    
    // Проверяем баланс отправителя
    const fromAccount = await client`
      SELECT balance FROM accounts WHERE id = ${fromAccountId}
    `;
    
    if (fromAccount.rows[0].balance < amount) {
      throw new Error('Недостаточно средств');
    }
    
    // Списываем
    await client`
      UPDATE accounts SET balance = balance - ${amount} 
      WHERE id = ${fromAccountId}
    `;
    
    // Зачисляем
    await client`
      UPDATE accounts SET balance = balance + ${amount} 
      WHERE id = ${toAccount.rows[0].id}
    `;
    
    // Записываем транзакцию
    const { rows } = await client`
      INSERT INTO transactions (from_account_id, to_account_id, amount, description)
      VALUES (${fromAccountId}, ${toAccount.rows[0].id}, ${amount}, ${description})
      RETURNING *
    `;
    
    return rows[0];
  } catch (error) {
    console.error('Ошибка создания транзакции:', error.message);
    throw error;
  }
}

// Вызываем инициализацию
initTables();