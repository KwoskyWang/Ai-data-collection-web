'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export default function Contact() {
  const t = useTranslations('contact')
  const tDirect = useTranslations('contact.direct')
  const params = useParams()
  const locale = params.locale as string

  const isEnglish = locale === 'en'

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{t('title')}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-slate-50 p-8 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">{tDirect('title')}</h3>
            <ul className="space-y-4">
              <li>
                <span className="text-sm text-slate-500">{tDirect('name')}:</span>
                <p className="text-slate-900 font-medium">{isEnglish ? 'Zuobin Wang' : '王作宾'}</p>
              </li>
              <li>
                <span className="text-sm text-slate-500">{tDirect('company')}:</span>
                <p className="text-slate-900 text-sm">
                  {isEnglish
                    ? 'Intelliocean Galaxy (Zhejiang) Technology Co., Ltd.'
                    : '智海星河（浙江）科技有限公司'}
                </p>
              </li>
              <li>
                <span className="text-sm text-slate-500">{tDirect('email')}:</span>
                <a href="mailto:wangzuobin@zdeep.net" className="text-blue-600 hover:text-blue-700">
                  wangzuobin@zdeep.net
                </a>
              </li>
              <li>
                <span className="text-sm text-slate-500">{tDirect('whatsapp')}:</span>
                <p className="text-slate-900">+86 182 6886 7327</p>
              </li>
              <li>
                <span className="text-sm text-slate-500">{tDirect('wechat')}:</span>
                <p className="text-slate-900">18268867327</p>
              </li>
              <li>
                <span className="text-sm text-slate-500">{tDirect('location')}:</span>
                <p className="text-slate-900">Hangzhou, China</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}