import './globals.css'
import React from 'react'

export const metadata = {
  title: 'دکتر دیدگر - موسسه انجام پروژه‌های علمی و دانشگاهی',
  description: 'موسسه دکتر دیدگر ارائه‌دهنده خدمات تخصصی انجام پروژه‌های علمی، پایان‌نامه، مقاله و تحقیقات دانشگاهی.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="rtl">
      <head>
        {/* Google font + Font Awesome (CDN) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}
