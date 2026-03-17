"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Briefcase, Phone, MapPin } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Ana Sayfa", href: "/", icon: Home },
  { label: "Hizmetler", href: "/hizmetlerimiz", icon: Briefcase },
  { label: "Konum", href: "/iletisim", icon: MapPin },
  { label: "Ara", href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, icon: Phone, isAction: true },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="mx-3 mb-3">
        <div className="bg-secondary/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-secondary-foreground/10">
          <div className="flex items-center justify-around h-16">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              if (item.isAction) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex flex-col items-center justify-center gap-1 px-4 py-2"
                  >
                    <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-full">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-xs font-medium text-secondary-foreground">{item.label}</span>
                  </a>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center justify-center gap-1 px-4 py-2"
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full transition-colors",
                      isActive ? "bg-primary/20" : "bg-transparent"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 transition-colors",
                        isActive ? "text-primary" : "text-secondary-foreground/70"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors",
                      isActive ? "text-primary" : "text-secondary-foreground/70"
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
