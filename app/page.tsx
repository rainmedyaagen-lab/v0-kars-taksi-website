import Link from "next/link"
import { Phone, Clock, Shield, MapPin, Star, ChevronRight, Plane, Mountain, Waves, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { siteConfig, services, blogPosts, faqs, testimonials } from "@/lib/site-config"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 py-16 lg:py-24 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Clock className="h-4 w-4" />
              7/24 Hizmetinizdeyiz
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6 leading-tight text-balance">
              Kars{"'"}ta Güvenilir Taksi ve Transfer Hizmeti
            </h1>
            <p className="text-lg lg:text-xl text-secondary-foreground/80 mb-8 leading-relaxed max-w-2xl">
              Havalimanı transferinden turistik gezi ulaşımına, şehir içi taksiden şehirlerarası transfere 
              kadar tüm ulaşım ihtiyaçlarınız için profesyonel hizmet. Kars taksi numarası için hemen arayın!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="gap-2 text-base">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  Hemen Ara: {siteConfig.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2 text-base border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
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
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-secondary-foreground/10">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm text-secondary-foreground/70">Güvenli Yolculuk</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm text-secondary-foreground/70">7/24 Hizmet</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-sm text-secondary-foreground/70">Bölgeye Hakim Sürücüler</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Hizmetlerimiz</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kars ve çevresinde her türlü ulaşım ihtiyacınız için profesyonel taksi ve transfer hizmetleri sunuyoruz.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 8).map((service) => (
              <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {service.icon === "plane" && <Plane className="h-6 w-6 text-primary group-hover:text-primary-foreground" />}
                      {service.icon === "mountain" && <Mountain className="h-6 w-6 text-primary group-hover:text-primary-foreground" />}
                      {service.icon === "waves" && <Waves className="h-6 w-6 text-primary group-hover:text-primary-foreground" />}
                      {service.icon === "building" && <Building className="h-6 w-6 text-primary group-hover:text-primary-foreground" />}
                      {!["plane", "mountain", "waves", "building"].includes(service.icon) && (
                        <MapPin className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-sm font-medium text-primary">
                      Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link href="/hizmetlerimiz">
                Tüm Hizmetleri Görüntüle
                <ChevronRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Neden Kars Taksi{"'"}yi Tercih Etmelisiniz?
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Yıllardır Kars ve çevresinde güvenilir ulaşım hizmeti sunuyoruz. Deneyimli sürücülerimiz, 
                bakımlı araçlarımız ve müşteri memnuniyeti odaklı yaklaşımımızla fark yaratıyoruz.
              </p>
              <div className="space-y-4">
                {[
                  { title: "7/24 Kesintisiz Hizmet", desc: "Gece gündüz her an ulaşabileceğiniz güvenilir taksi hizmeti" },
                  { title: "Bölgeye Hakim Sürücüler", desc: "Kars ve çevresini çok iyi tanıyan deneyimli sürücüler" },
                  { title: "Güvenli ve Konforlu Araçlar", desc: "Düzenli bakımı yapılan, temiz ve konforlu araç filosu" },
                  { title: "Şeffaf Fiyatlandırma", desc: "Gizli ücret yok, önceden bilgilendirme ile net fiyatlar" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-secondary rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <svg viewBox="0 0 24 24" className="w-12 h-12 text-primary-foreground" fill="currentColor">
                        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                      </svg>
                    </div>
                    <p className="text-4xl font-bold text-secondary-foreground mb-2">10+</p>
                    <p className="text-secondary-foreground/70">Yıllık Deneyim</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Popüler Destinasyonlar
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kars{"'"}ın en çok ziyaret edilen turistik noktalarına konforlu ve güvenli transfer hizmeti sunuyoruz.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Kars Havalimanı", desc: "Harakani Havalimanı transferi", href: "/hizmetlerimiz/kars-havalimani-taksi", icon: Plane },
              { title: "Ani Harabeleri", desc: "UNESCO Dünya Mirası", href: "/hizmetlerimiz/ani-harabeleri-ulasim", icon: Building },
              { title: "Çıldır Gölü", desc: "Doğa harikası göl turu", href: "/hizmetlerimiz/cildir-golu-ulasim", icon: Waves },
              { title: "Sarıkamış Kayak Merkezi", desc: "Cıbıltepe kayak transferi", href: "/hizmetlerimiz/sarikamis-kayak-merkezi-transfer", icon: Mountain },
              { title: "Kars Otogarı", desc: "Terminal transfer hizmeti", href: "/hizmetlerimiz/kars-otogar-taksi", icon: MapPin },
              { title: "Şehir Merkezi", desc: "Kars içi ulaşım", href: "/hizmetlerimiz/kars-merkez-taksi", icon: Building },
            ].map((dest) => (
              <Link key={dest.href} href={dest.href}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div className="h-32 bg-secondary flex items-center justify-center">
                    <dest.icon className="h-12 w-12 text-primary" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {dest.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{dest.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Hemen Taksi Çağırın
            </h2>
            <p className="text-secondary-foreground/80 mb-8">
              Kars{"'"}ta güvenilir taksi hizmeti için bizi hemen arayın veya WhatsApp üzerinden ulaşın. 
              7/24 hizmetinizdeyiz.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild size="lg" className="gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi hizmeti almak istiyorum.`}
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

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Memnun müşterilerimizin deneyimlerini okuyun.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm mb-4 leading-relaxed">{t.text}</p>
                  <div>
                    <p className="font-medium text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Sıkça Sorulan Sorular
              </h2>
              <p className="text-muted-foreground">
                Kars taksi hizmeti hakkında merak edilenler.
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.slice(0, 5).map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-background rounded-xl px-6 border border-border/50">
                  <AccordionTrigger className="text-left font-medium py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="/sss">Tüm Soruları Gör</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">Blog</h2>
              <p className="text-muted-foreground">Kars ulaşımı ve gezi rehberleri</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/blog">
                Tüm Yazılar <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
                  <div className="h-40 bg-secondary flex items-center justify-center">
                    <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime} okuma</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Kars{"'"}ta Güvenilir Taksi Hizmeti İçin Bizi Arayın
            </h2>
            <p className="text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
              Havalimanı transferi, turistik gezi ulaşımı, şehir içi taksi veya şehirlerarası transfer 
              için profesyonel hizmet. WhatsApp veya telefonla hemen ulaşın!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2 border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
                <Link href="/iletisim">
                  İletişim Sayfası
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
