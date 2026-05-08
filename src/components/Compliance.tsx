import { useTranslations } from 'next-intl'

const checkIcon = (
  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

export default function Compliance() {
  const t = useTranslations('compliance')

  const items = [
    'consent',
    'privacy',
    'masking',
    'nda',
    'delivery',
  ] as const

  return (
    <section id="compliance" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Trust & Safety
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t('title')}</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-start gap-4 p-5 bg-slate-800/50 rounded-xl border border-slate-700"
            >
              <div className="flex-shrink-0 mt-0.5">{checkIcon}</div>
              <p className="text-slate-300 leading-relaxed">{t(`items.${item}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}