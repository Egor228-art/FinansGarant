'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

export default function Navigation() {
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { data: session } = useSession()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isActive = (path) => pathname === path ? 'active' : ''

  if (!mounted) {
    return (
      <nav className="main-nav">
        <div className="nav-container">
          <div className="nav-links">
            <Link href="/">Главная</Link>
            <Link href="/cards">Карты</Link>
            <Link href="/loans">Кредиты</Link>
            <Link href="/deposits">Вклады</Link>
            <Link href="/about">О банке</Link>
            <Link href="/contacts">Контакты</Link>
            <Link href="/blog">Новости</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <Link href="/?login=true" className="nav-login">Войти</Link>
        </div>
      </nav>
    )
  }

  return (
    <nav className="main-nav">
      <div className="nav-container">
        <div className="nav-links">
          <Link href="/" className={isActive('/')}>Главная</Link>
          <Link href="/cards" className={isActive('/cards')}>Карты</Link>
          <Link href="/loans" className={isActive('/loans')}>Кредиты</Link>
          <Link href="/deposits" className={isActive('/deposits')}>Вклады</Link>
          <Link href="/about" className={isActive('/about')}>О банке</Link>
          <Link href="/contacts" className={isActive('/contacts')}>Контакты</Link>
          <Link href="/blog" className={isActive('/blog')}>Новости</Link>
          <Link href="/faq" className={isActive('/faq')}>FAQ</Link>
        </div>
        {session?.user ? (
          <Link href="/dashboard" className="nav-user">
            👤 {session.user.name || session.user.email.split('@')[0]}
          </Link>
        ) : (
          <Link href="/?login=true" className="nav-login">Войти</Link>
        )}
      </div>
    </nav>
  )
}