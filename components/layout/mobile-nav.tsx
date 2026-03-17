"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Car, MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Ana Sayfa", href: "/", icon: Home },
  { label: "Hizmetler", href: "/hizmetlerimiz", icon: Car },
  { label: "WhatsApp", href: `https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi hizmeti almak istiyorum.`, icon: MessageCircle, isExternal: true, highlight: true },
  { label: "Hemen Ara", href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, icon: Phone, isAction: true },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden safe-area-inset-bottom">
      {/* Premium glass effect background */}
      <div className="mx-2 mb-2">
        <div className="relative bg-secondary/[0.97] backdrop-blur-xl rounded-2xl shadow-2xl border border-white/[0.08] overflow-hidden">
          {/* Subtle top gradient line */}
          <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          
          <div className="flex items-stretch h-[68px]">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              // WhatsApp highlight button
              if (item.highlight) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col items-center justify-center gap-1 relative"
                  >
                    <div className="flex items-center justify-center w-11 h-11 bg-[#25D366] rounded-xl shadow-lg shadow-[#25D366]/25 transition-transform active:scale-95">
                      <Icon className="h-5 w-5 text-white" strokeWidth={2.25} />
                    </div>
                    <span className="text-[10px] font-semibold text-[#25D366] tracking-wide">{item.label}</span>
                  </a>
                )
              }

              // Call action button
              if (item.isAction) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex-1 flex flex-col items-center justify-center gap-1"
                  >
                    <div className="flex items-center justify-center w-11 h-11 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg shadow-primary/25 transition-transform active:scale-95">
                      <Icon className="h-5 w-5 text-primary-foreground" strokeWidth={2.25} />
                    </div>
                    <span className="text-[10px] font-semibold text-primary tracking-wide">{item.label}</span>
                  </a>
                )
              }

              // Regular nav items
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex-1 flex flex-col items-center justify-center gap-1 group"
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200",
                      isActive 
                        ? "bg-white/10" 
                        : "group-active:bg-white/5"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 transition-colors",
                        isActive ? "text-primary" : "text-secondary-foreground/60"
                      )}
                      strokeWidth={isActive ? 2.25 : 1.75}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-medium tracking-wide transition-colors",
                      isActive ? "text-primary" : "text-secondary-foreground/60"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
