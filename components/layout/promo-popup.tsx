"use client"

import { useState, useEffect } from "react"
import { X, Phone, Clock, Shield, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

const POPUP_STORAGE_KEY = "kars-taksi-popup-v2"

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const isDismissed = sessionStorage.getItem(POPUP_STORAGE_KEY)
    if (!isDismissed) {
      const timer = setTimeout(() => setIsOpen(true), 4000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    sessionStorage.setItem(POPUP_STORAGE_KEY, "true")
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with subtle blur */}
      <div
        className="absolute inset-0 bg-secondary/70 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={handleClose}
      />

      {/* Modal - More compact and elegant */}
      <div className="relative w-full max-w-sm bg-card rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Decorative gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
        
        {/* Close Button - More subtle */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors z-10"
          aria-label="Kapat"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Content */}
        <div className="p-6 pt-8">
          {/* Badge */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
              <Clock className="h-3 w-3" />
              7/24 Aktif
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-xl font-bold text-foreground text-center mb-2 text-balance">
            Kars{"'"}ta Nereye Gitmek İstersiniz?
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6 leading-relaxed">
            Havalimanı, Ani Harabeleri, Çıldır Gölü veya şehir içi - tek bir aramayla yanınızdayız.
          </p>

          {/* Trust indicators */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5 text-primary" />
              <span>Güvenli</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 text-primary fill-primary" />
              <span>4.9 Puan</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span>Hızlı</span>
            </div>
          </div>

          {/* CTA Buttons - Stacked */}
          <div className="flex flex-col gap-2.5">
            <Button asChild size="lg" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20">
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                <Phone className="h-5 w-5 mr-2" />
                Hemen Ara
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="w-full h-12 text-base font-semibold border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
            >
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi rezervasyonu yapmak istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 mr-2" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp ile Yaz
              </a>
            </Button>
          </div>

          {/* Dismiss text */}
          <button 
            onClick={handleClose}
            className="w-full mt-4 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Şimdi değil
          </button>
        </div>
      </div>
    </div>
  )
}
