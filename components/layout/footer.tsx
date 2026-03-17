import Link from "next/link"
import { Phone, Mail, MapPin, Clock, ChevronRight, Shield, Star, Headphones } from "lucide-react"
import { siteConfig, services, blogPosts } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Pre-footer CTA strip */}
      <div className="bg-gradient-to-r from-primary/95 to-accent/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg">
                <Headphones className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary-foreground">Hemen Destek Alın</p>
                <p className="text-xs text-primary-foreground/80">7/24 müşteri hizmetleri</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <a 
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Company Info - Wider */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-primary-foreground" fill="currentColor">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
              <span className="text-lg font-bold">Kars Taksi</span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-5 max-w-xs">
              Kars{"'"}ın köklü taksi hizmeti. Güvenli, konforlu ve dakik ulaşım için 10 yılı aşkın tecrübemizle hizmetinizdeyiz.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-5">
              <div className="flex items-center gap-1.5 bg-secondary-foreground/5 px-2.5 py-1.5 rounded-lg">
                <Shield className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium text-secondary-foreground/80">Lisanslı</span>
              </div>
              <div className="flex items-center gap-1.5 bg-secondary-foreground/5 px-2.5 py-1.5 rounded-lg">
                <Star className="h-3.5 w-3.5 text-primary fill-primary" />
                <span className="text-xs font-medium text-secondary-foreground/80">4.9 Puan</span>
              </div>
              <div className="flex items-center gap-1.5 bg-secondary-foreground/5 px-2.5 py-1.5 rounded-lg">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium text-secondary-foreground/80">7/24</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-secondary-foreground/5 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-secondary-foreground/5 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold mb-4 text-secondary-foreground">Sayfalar</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Ana Sayfa", href: "/" },
                { label: "Hakkımızda", href: "/hakkimizda" },
                { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
                { label: "Blog", href: "/blog" },
                { label: "SSS", href: "/sss" },
                { label: "İletişim", href: "/iletisim" },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-secondary-foreground/65 hover:text-primary transition-colors inline-flex items-center gap-1">
                    <ChevronRight className="h-3 w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold mb-4 text-secondary-foreground">Popüler Hizmetler</h3>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetlerimiz/${service.slug}`}
                    className="text-sm text-secondary-foreground/65 hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    <ChevronRight className="h-3 w-3" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold mb-4 text-secondary-foreground">İletişim</h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg shrink-0 mt-0.5">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-secondary-foreground/50 font-medium">Telefon</p>
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors font-medium">
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg shrink-0 mt-0.5">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-secondary-foreground/50 font-medium">E-posta</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg shrink-0 mt-0.5">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-secondary-foreground/50 font-medium">Adres</p>
                  <p className="text-sm text-secondary-foreground/80">
                    {siteConfig.address}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg shrink-0 mt-0.5">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-secondary-foreground/50 font-medium">Çalışma Saatleri</p>
                  <p className="text-sm text-secondary-foreground/80 font-medium">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-secondary-foreground/50">
              © {new Date().getFullYear()} Kars Taksi. Rain Media Agency Tarafından Yapılmıştır. Tüm Hakları Saklıdır.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/gizlilik-politikasi" className="text-xs text-secondary-foreground/50 hover:text-primary transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kullanim-kosullari" className="text-xs text-secondary-foreground/50 hover:text-primary transition-colors">
                Kullanım Koşulları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
