import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { MobileNav } from '@/components/layout/mobile-nav'
import { FloatingButtons } from '@/components/layout/floating-buttons'
import { PromoPopup } from '@/components/layout/promo-popup'
import { Preloader } from '@/components/layout/preloader'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: 'Kars Taksi | 7/24 Güvenilir Taksi ve Transfer Hizmeti',
    template: '%s | Kars Taksi',
  },
  description: 'Kars\'ın en güvenilir 7/24 taksi ve transfer hizmeti. Havalimanı transferi, Ani Harabeleri, Çıldır Gölü, Sarıkamış ulaşımı. Hemen arayın!',
  keywords: ['Kars taksi', 'Kars havalimanı taksi', 'Kars transfer', 'Ani Harabeleri ulaşım', 'Çıldır Gölü taksi', 'Sarıkamış transfer', 'Kars 7/24 taksi'],
  authors: [{ name: 'Kars Taksi' }],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Kars Taksi',
    title: 'Kars Taksi | 7/24 Güvenilir Taksi ve Transfer Hizmeti',
    description: 'Kars\'ın en güvenilir 7/24 taksi ve transfer hizmeti. Havalimanı transferi, turistik gezi ulaşımı ve şehir içi taksi.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Preloader />
        <Header />
        <main className="min-h-screen pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileNav />
        <FloatingButtons />
        <PromoPopup />
        <Analytics />
      </body>
    </html>
  )
}
