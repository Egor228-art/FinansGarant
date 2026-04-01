import './globals.css'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import { Providers } from './providers'
import Navigation from './components/Navigation'
import UserInfo from './components/UserInfo'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ФинансГарант | Надежный банк для вас',
  description: 'Кредиты, вклады, карты, переводы. Онлайн-банкинг 24/7.',
}

function Header() {
  return (
    <header className="main-header">
      <div className="header-content">
        <Link href="/" className="logo-link" style={{ textDecoration: 'none' }}>
          <div className="logo">
            <h1>🏦 ФинансГарант</h1>
            <p className="logo-subtitle">Надежный банк для вас</p>
          </div>
        </Link>
        <UserInfo />
      </div>
      <Navigation />
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ФинансГарант</h3>
          <p>Лицензия ЦБ РФ № 1481</p>
          <p>© 2024 Все права защищены</p>
        </div>
        <div className="footer-section">
          <h3>Продукты</h3>
          <Link href="/cards">Карты</Link>
          <Link href="/loans">Кредиты</Link>
          <Link href="/deposits">Вклады</Link>
          <Link href="/dashboard">Онлайн-банкинг</Link>
        </div>
        <div className="footer-section">
          <h3>О банке</h3>
          <Link href="/about">О нас</Link>
          <Link href="/contacts">Контакты</Link>
          <Link href="/blog">Новости</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <div className="footer-section">
          <h3>Контакты</h3>
          <p>📞 8-800-555-35-35</p>
          <p>📧 support@finansgarant.ru</p>
          <p>📍 Москва, ул. Банковская, 10</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Работаем 24/7 | Онлайн-банкинг без выходных</p>
      </div>
    </footer>
  )
}

function RootLayoutContent({ children }) {
  return (
    <>
      <Header />
      <main className="container">{children}</main>
      <Footer />
    </>
  )
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <Providers>
          <RootLayoutContent>{children}</RootLayoutContent>
        </Providers>
      </body>
    </html>
  )
}