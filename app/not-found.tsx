"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, Phone, ArrowLeft, MapPin } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <MapPin className="w-16 h-16 text-primary" />
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold text-lg">
              ?
            </div>
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-8xl md:text-9xl font-bold text-primary mb-4">404</h1>
        
        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
          Sayfa Bulunamadi
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto leading-relaxed">
          Aradiginiz sayfa mevcut degil veya tasınmis olabilir. 
          Endiselenmeyin, sizi dogru yere ulastiralim!
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/">
              <Home className="w-5 h-5 mr-2" />
              Ana Sayfaya Don
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
              <Phone className="w-5 h-5 mr-2" />
              Bizi Arayin
            </a>
          </Button>
        </div>

        {/* Quick Links */}
        <div className="bg-muted rounded-2xl p-6 md:p-8">
          <h3 className="font-semibold text-secondary mb-4">Yararli Linkler</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link 
              href="/hizmetlerimiz" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Hizmetlerimiz
            </Link>
            <Link 
              href="/hakkimizda" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Hakkimizda
            </Link>
            <Link 
              href="/iletisim" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Iletisim
            </Link>
            <Link 
              href="/sss" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Sikca Sorulan Sorular
            </Link>
          </div>
        </div>

        {/* Back Button */}
        <button 
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mt-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Onceki Sayfaya Don
        </button>
      </div>
    </div>
  )
}
