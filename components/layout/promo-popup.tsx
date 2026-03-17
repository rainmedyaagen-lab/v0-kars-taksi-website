"use client"

import { useState, useEffect } from "react"
import { X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { siteConfig } from "@/lib/site-config"

const POPUP_STORAGE_KEY = "kars-taksi-popup-dismissed"

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [dontShowAgain, setDontShowAgain] = useState(false)

  useEffect(() => {
    const isDismissed = localStorage.getItem(POPUP_STORAGE_KEY)
    if (!isDismissed) {
      const timer = setTimeout(() => setIsOpen(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem(POPUP_STORAGE_KEY, "true")
    }
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-background rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors z-10"
          aria-label="Kapat"
        >
          <X className="h-5 w-5 text-muted-foreground" />
        </button>

        {/* Header with Gradient */}
        <div className="bg-secondary px-6 py-8 text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mx-auto mb-4">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary-foreground" fill="currentColor">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-secondary-foreground mb-2">
            Kars Taksi{"'"}ye Hoş Geldiniz!
          </h2>
          <p className="text-secondary-foreground/80 text-sm">
            7/24 Güvenilir Taksi ve Transfer Hizmeti
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-muted-foreground text-center mb-6 leading-relaxed">
            Kars Havalimanı transferi, Ani Harabeleri turu, Çıldır Gölü gezisi veya şehir içi 
            ulaşım için hemen bizi arayın. Profesyonel sürücülerimiz ve konforlu araçlarımızla 
            güvenle seyahat edin.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3">
            <Button asChild size="lg" className="w-full gap-2">
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                <Phone className="h-5 w-5" />
                Hemen Ara: {siteConfig.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi hizmeti almak istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp ile Ulaş
              </a>
            </Button>
          </div>

          {/* Don't show again checkbox */}
          <div className="flex items-center gap-2 mt-6 justify-center">
            <Checkbox
              id="dont-show"
              checked={dontShowAgain}
              onCheckedChange={(checked) => setDontShowAgain(checked as boolean)}
            />
            <label htmlFor="dont-show" className="text-sm text-muted-foreground cursor-pointer">
              Bir daha gösterme
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
