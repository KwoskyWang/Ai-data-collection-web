'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'

export default function ContactForm() {
  const t = useTranslations('contact')
  const tDirect = useTranslations('contact.direct')
  const params = useParams()
  const locale = params.locale as string

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    messenger: '',
    dataType: '',
    scenario: '',
    volume: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)

    // Reset after showing success
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        company: '',
        email: '',
        messenger: '',
        dataType: '',
        scenario: '',
        volume: '',
        message: '',
      })
    }, 3000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h3 className="text-xl font-semibold text-slate-900 mb-6">{t('title')}</h3>
        <p className="text-slate-600 mb-8">{t('subtitle')}</p>

        {submitted ? (
          <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 font-medium">
              {locale === 'en' ? 'Thank you! We will be in touch soon.' : '感谢您的留言，我们会尽快与您联系。'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.name')} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.company')}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.email')} *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="messenger" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.messenger')}
                </label>
                <input
                  type="text"
                  id="messenger"
                  name="messenger"
                  value={formData.messenger}
                  onChange={handleChange}
                  placeholder={locale === 'en' ? 'WhatsApp / WeChat ID' : 'WhatsApp / 微信ID'}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="dataType" className="block text-sm font-medium text-slate-700 mb-1">
                {t('form.dataType')}
              </label>
              <select
                id="dataType"
                name="dataType"
                value={formData.dataType}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="">--</option>
                <option value="robotics">{locale === 'en' ? 'Robotics / Embodied AI' : '机器人 / 具身智能'}</option>
                <option value="vision">{locale === 'en' ? 'Industrial Vision' : '工业视觉'}</option>
                <option value="workflow">{locale === 'en' ? 'Human Workflow / BPO' : '人工流程 / BPO'}</option>
                <option value="annotation">{locale === 'en' ? 'Annotation & Evaluation' : '标注与评估'}</option>
                <option value="other">{locale === 'en' ? 'Other' : '其他'}</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="scenario" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.scenario')}
                </label>
                <input
                  type="text"
                  id="scenario"
                  name="scenario"
                  value={formData.scenario}
                  onChange={handleChange}
                  placeholder={locale === 'en' ? 'e.g., Factory floor, Warehouse' : '例如：工厂车间、仓库'}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="volume" className="block text-sm font-medium text-slate-700 mb-1">
                  {t('form.volume')}
                </label>
                <input
                  type="text"
                  id="volume"
                  name="volume"
                  value={formData.volume}
                  onChange={handleChange}
                  placeholder={locale === 'en' ? 'e.g., 10K images' : '例如：1万张图片'}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                {t('form.message')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t('form.sending') : t('form.submit')}
            </button>
          </form>
        )}
      </div>

      <div className="bg-slate-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">{tDirect('title')}</h3>
        <ul className="space-y-4">
          <li>
            <span className="text-sm text-slate-500">{tDirect('name')}:</span>
            <p className="text-slate-900 font-medium">Zuobin Wang</p>
          </li>
          <li>
            <span className="text-sm text-slate-500">{tDirect('company')}:</span>
            <p className="text-slate-900 text-sm">Intelliocean Galaxy (Zhejiang) Technology Co., Ltd.</p>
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
  )
}