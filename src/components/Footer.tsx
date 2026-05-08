import Link from 'next/link'
import { useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IO</span>
              </div>
              <span className="font-semibold text-white text-lg">Intelliocean</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{t('tagline')}</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2">
              {['home', 'services', 'dataScenarios', 'pilotProcess', 'compliance', 'contact'].map((key) => (
                <li key={key}>
                  <Link href={`/en#${key === 'home' ? '' : key}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{t('contactInfo')}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Intelliocean Galaxy (Zhejiang) Technology Co., Ltd.</li>
              <li>Hangzhou, China</li>
              <li className="pt-2">
                <a href="mailto:wangzuobin@zdeep.net" className="hover:text-white transition-colors">
                  wangzuobin@zdeep.net
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-sm text-center">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  )
}