'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useParams } from 'next/navigation'

const navItems = [
  { key: 'home', href: '' },
  { key: 'services', href: '#services' },
  { key: 'pilotProcess', href: '#pilot-process' },
  { key: 'compliance', href: '#compliance' },
  { key: 'contact', href: '#contact' },
]

export default function Navigation() {
  const t = useTranslations('nav')
  const params = useParams()
  const locale = params.locale as string
  const [isOpen, setIsOpen] = useState(false)

  const toggleLanguage = () => {
    const newLocale = locale === 'en' ? 'zh' : 'en'
    window.location.href = `/${newLocale}`
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">IO</span>
            </div>
            <span className="font-semibold text-slate-900 text-lg hidden sm:block">Intelliocean</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={`/${locale}${item.href}`}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {locale === 'en' ? '中文' : 'EN'}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              {locale === 'en' ? 'Request a Pilot' : '申请试点'}
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-slate-100">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={`/${locale}${item.href}`}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-base font-medium text-slate-600 hover:text-slate-900"
              >
                {t(item.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 block w-full text-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              {locale === 'en' ? 'Request a Pilot' : '申请试点'}
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}