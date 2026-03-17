import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Phone, ChevronRight, Plane, Car, Briefcase, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig, services } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description: "Kars Taksi hizmetleri: Havalimanı transferi, şehir içi taksi, Ani Harabeleri, Çıldır Gölü, Sarıkamış ulaşımı, VIP transfer ve daha fazlası.",
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <PageBreadcrumb items={[{ label: "Hizmetlerimiz" }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
              Taksi ve Transfer Hizmetlerimiz
            </h1>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed">
              Kars ve çevresinde her türlü ulaşım ihtiyacınız için profesyonel çözümler sunuyoruz. 
              Havalimanı transferinden turistik tur ulaşımına, şehir içi taksiden şehirlerarası 
              transfere kadar tüm hizmetlerimiz 7/24 aktif.
            </p>
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* Airport & Terminal Services */}
          <div className="mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Plane className="h-5 w-5 text-primary" />
              </div>
              Havalimanı ve Terminal Hizmetleri
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.filter(s => 
                s.slug.includes("havalimani") || s.slug.includes("otogar")
              ).map((service) => {
                return (
                  <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 group overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={service.image || "/images/kars-taksi-hizmeti.jpg"}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {service.shortDescription}
                          </p>
                          <span className="inline-flex items-center text-sm font-medium text-primary">
                            Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Tourist Destinations */}
          <div className="mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Camera className="h-5 w-5 text-primary" />
              </div>
              Turistik Destinasyon Transferleri
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.filter(s => 
                s.slug.includes("ani") || s.slug.includes("cildir") || s.slug.includes("sarikamis") || s.slug.includes("turistik")
              ).map((service) => {
                return (
                  <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 group overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={service.image || "/images/kars-taksi-hizmeti.jpg"}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {service.shortDescription}
                          </p>
                          <span className="inline-flex items-center text-sm font-medium text-primary">
                            Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* City & Regional Services */}
          <div className="mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Car className="h-5 w-5 text-primary" />
              </div>
              Şehir İçi ve Şehirlerarası Hizmetler
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.filter(s => 
                s.slug.includes("merkez") || s.slug.includes("sehir") || s.slug === "kars-taksi" || s.slug.includes("7-24")
              ).map((service) => {
                return (
                  <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 group overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={service.image || "/images/kars-taksi-hizmeti.jpg"}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {service.shortDescription}
                          </p>
                          <span className="inline-flex items-center text-sm font-medium text-primary">
                            Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Premium Services */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              Özel ve Kurumsal Hizmetler
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.filter(s => 
                s.slug.includes("kurumsal") || s.slug.includes("ozel") || s.slug.includes("otel")
              ).map((service) => {
                return (
                  <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 group overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={service.image || "/images/kars-taksi-hizmeti.jpg"}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {service.shortDescription}
                          </p>
                          <span className="inline-flex items-center text-sm font-medium text-primary">
                            Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Hangi Hizmeti Arıyorsunuz?
            </h2>
            <p className="text-secondary-foreground/80 mb-8">
              İhtiyacınıza uygun hizmeti seçin veya bizi arayarak detaylı bilgi alın. 
              Özel talepleriniz için de çözüm üretebiliriz.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </Button>
              <Button asChild size="lg" className="gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, hizmetleriniz hakkında bilgi almak istiyorum.`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
