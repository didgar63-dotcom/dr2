'use client'
import React, { useState } from 'react'

export default function ClientHome() {
  const [lang, setLang] = useState<'fa'|'ar'|'en'>('fa')
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  function switchLanguage(code:'fa'|'ar'|'en') {
    setLang(code)
    document.documentElement.lang = code === 'fa' ? 'fa' : (code === 'ar' ? 'ar' : 'en')
    document.documentElement.dir = code === 'en' ? 'ltr' : 'rtl'
  }

  async function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    const form = new FormData(e.currentTarget)
    const payload: any = {}
    form.forEach((v,k) => payload[k] = v)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      })
      const j = await res.json()
      if (j.success) {
        setSuccess(lang === 'fa' ? 'درخواست شما با موفقیت ارسال شد!' : lang === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Your request has been sent successfully!')
        e.currentTarget.reset()
      } else {
        setSuccess('خطا در ارسال')
      }
    } catch (err) {
      console.error(err)
      setSuccess('خطا در ارسال')
    } finally {
      setSending(false)
      setTimeout(()=>setSuccess(null), 5000)
    }
  }

  return (
    <div>
      {/* Language buttons */}
      <div className="fixed top-4 left-4 z-50 flex gap-2">
        <button onClick={() => switchLanguage('fa')} className={`lang-btn px-3 py-1 rounded-full text-sm font-medium ${lang==='fa' ? 'active' : ''}`}>فا</button>
        <button onClick={() => switchLanguage('ar')} className={`lang-btn px-3 py-1 rounded-full text-sm font-medium ${lang==='ar' ? 'active' : ''}`}>عر</button>
        <button onClick={() => switchLanguage('en')} className={`lang-btn px-3 py-1 rounded-full text-sm font-medium ${lang==='en' ? 'active' : ''}`}>EN</button>
      </div>

      {/* Header */}
      <header className="gradient-bg text-white shadow-2xl">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <i className="fas fa-graduation-cap text-2xl text-purple-600"></i>
              </div>
              <h1 className="text-2xl font-bold">دکتر دیدگر</h1>
            </div>
            <div className="hidden md:flex space-x-8 space-x-reverse">
              <a href="#home" className="nav-link hover:text-yellow-300 cursor-pointer">خانه</a>
              <a href="#services" className="nav-link hover:text-yellow-300 cursor-pointer">خدمات</a>
              <a href="#about" className="nav-link hover:text-yellow-300 cursor-pointer">درباره ما</a>
              <a href="#contact" className="nav-link hover:text-yellow-300 cursor-pointer">تماس</a>
            </div>
            <button className="md:hidden text-white">
              <i className="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="gradient-bg text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 typing-animation">موسسه دکتر دیدگر</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">ارائه‌دهنده خدمات تخصصی انجام پروژه‌های علمی و دانشگاهی</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button onClick={() => { document.getElementById('services')?.scrollIntoView({behavior:'smooth'}) }} className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-purple-800 transition-all transform hover:scale-105 pulse-animation">
              <i className="fas fa-rocket ml-2"></i>
              شروع پروژه
            </button>
            <button onClick={() => { document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}) }} className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105">
              <i className="fas fa-phone ml-2"></i>
              تماس با ما
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">خدمات ما</h3>
            <p className="text-xl text-gray-600">ارائه کاملترین خدمات در زمینه پروژه‌های علمی</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card example */}
            <div className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center relative overflow-hidden">
              <div className="service-icon mb-6">
                <svg className="w-20 h-20 mx-auto" viewBox="0 0 100 100" fill="none" dangerouslySetInnerHTML={{__html: `<rect x="18" y="12" width="54" height="70" rx="4" fill="#667eea"/>`}} />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-800">پایان‌نامه</h4>
              <p className="text-gray-600 mb-6">انجام پایان‌نامه‌های کارشناسی، ارشد و دکتری در تمام رشته‌ها</p>
              <button onClick={() => alert('اطلاعات بیشتر')} className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full">
                <i className="fas fa-info-circle ml-2"></i> اطلاعات بیشتر
              </button>
            </div>

            {/* Reuse same style for other services (shortened for brevity) */}
            <div className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4 text-gray-800">تحلیل آماری</h4>
              <p className="text-gray-600 mb-6">تحلیل داده‌ها با SPSS، R، Python</p>
              <button onClick={() => alert('اطلاعات بیشتر')} className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-3 rounded-full">
                <i className="fas fa-info-circle ml-2"></i> اطلاعات بیشتر
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4 text-gray-800">مقاله علمی</h4>
              <p className="text-gray-600 mb-6">نگارش و چاپ مقالات در مجلات معتبر</p>
              <button onClick={() => alert('اطلاعات بیشتر')} className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-3 rounded-full">
                <i className="fas fa-info-circle ml-2"></i> اطلاعات بیشتر
              </button>
            </div>

            {/* more cards can be added similarly... */}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-gray-800 mb-6">درباره موسسه دکتر دیدگر</h3>
              <p className="text-lg text-gray-600 mb-6">موسسه دکتر دیدگر با بیش از ۱۰ سال تجربه در زمینه انجام پروژه‌های علمی و دانشگاهی، با تیمی متشکل از اساتید و متخصصان برجسته، خدمات باکیفیت و تخصصی ارائه می‌دهد.</p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 text-xl ml-3"></i>
                  <span className="text-gray-700">تیم متخصص و با تجربه</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 text-xl ml-3"></i>
                  <span className="text-gray-700">تحویل به موقع پروژه‌ها</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center animate-float">
                <i className="fas fa-university text-white text-8xl"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 gradient-bg text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">تماس با ما</h3>
            <p className="text-xl opacity-90">آماده پاسخگویی و ارائه مشاوره رایگان</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-8">
                <div className="flex items-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center ml-4 shadow-lg">
                    <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke="currentColor" strokeWidth="1.2" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">تلفن تماس</h4>
                    <p className="opacity-90 text-lg">09124067596</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center ml-4 shadow-lg">
                    <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none"><path d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8" stroke="currentColor" strokeWidth="1.2" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">ایمیل</h4>
                    <p className="opacity-90 text-lg">info@drdidgar.com</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center ml-4 shadow-lg">
                    <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.2"/></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">ساعات کاری</h4>
                    <p className="opacity-90 text-lg">شنبه تا پنج‌شنبه: ۸ صبح تا ۱۰ شب</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form rounded-2xl p-8">
              <form onSubmit={submitForm} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">نام و نام خانوادگی</label>
                  <input name="fullName" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:outline-none transition-colors text-gray-900 bg-white" placeholder="نام کامل خود را وارد کنید" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">شماره تماس</label>
                  <input name="phone" type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:outline-none transition-colors text-gray-900 bg-white" placeholder="09xxxxxxxxx" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">نوع خدمت</label>
                  <select name="serviceType" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:outline-none transition-colors text-gray-900 bg-white">
                    <option value="">انتخاب کنید</option>
                    <option value="thesis">پایان‌نامه</option>
                    <option value="article">مقاله علمی</option>
                    <option value="analysis">تحلیل آماری</option>
                    <option value="research">تحقیق بازار</option>
                    <option value="programming">برنامه‌نویسی</option>
                    <option value="consulting">مشاوره</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">توضیحات پروژه</label>
                  <textarea name="description" required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:outline-none transition-colors text-gray-900 bg-white" placeholder="لطفاً جزئیات پروژه خود را شرح دهید..." />
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                  {sending ? 'در حال ارسال...' : 'ارسال درخواست'}
                </button>

                {success && <div id="successMessage" className="mt-4 p-3 bg-white text-gray-900 rounded">{success}</div>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <p>© {new Date().getFullYear()} موسسه دکتر دیدگر — تمامی حقوق محفوظ است.</p>
        </div>
      </footer>
    </div>
  )
}
