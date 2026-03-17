import Link from "next/link"
import { Phone, Clock, Shield, MapPin, Star, ChevronRight, Plane, Mountain, Snowflake, Building, ArrowRight, Users, Award, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { siteConfig, services, blogPosts, faqs, testimonials } from "@/lib/site-config"

const iconMap: Record<string, React.ElementType> = {
  plane: Plane,
  mountain: Mountain,
  snowflake: Snowflake,
  building: Building,
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Premium & Conversion Focused */}
      <section className="relative bg-secondary overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
        </div>
        
        <div className="container mx-auto px-4 py-14 lg:py-20 relative">
          <div className="max-w-3xl">
            {/* Trust indicator badge */}
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary px-3.5 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="flex items-center justify-center w-2 h-2 bg-primary rounded-full animate-pulse" />
              7/24 Aktif - Ortalama Varış 8 dk
            </div>
            
            <h1 className="text-4xl lg:text-[3.5rem] font-bold text-secondary-foreground mb-5 leading-[1.1] tracking-tight text-balance">
              Kars{"'"}ta Güvenilir ve Konforlu Taksi Hizmeti
            </h1>
            
            <p className="text-lg text-secondary-foreground/75 mb-8 leading-relaxed max-w-2xl">
              Havalimanı transferinden Ani Harabeleri{"'"}ne, Çıldır Gölü{"'"}nden Sarıkamış Kayak Merkezi{"'"}ne 
              kadar Kars{"'"}ın her noktasına güvenle ulaştırıyoruz. <strong className="text-secondary-foreground">Tek aramayla kapınızdayız.</strong>
            </p>
            
            {/* Primary CTA Group */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button asChild size="lg" className="h-13 px-7 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  Hemen Ara
                </a>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="h-13 px-7 text-base font-semibold bg-[#25D366] hover:bg-[#1da851] text-white shadow-lg shadow-[#25D366]/20"
              >
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi çağırmak istiyorum.`}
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
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 border-t border-secondary-foreground/10">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-sm text-secondary-foreground/70 font-medium">4.9/5 Müşteri Puanı</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-sm text-secondary-foreground/70">Sigortalı Araçlar</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm text-secondary-foreground/70">10.000+ Mutlu Yolcu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Destinations - High Intent */}
      <section className="py-12 lg:py-16 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-1">Nereye Gitmek İstiyorsunuz?</h2>
              <p className="text-sm text-muted-foreground">En çok talep edilen rotalarımız</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { title: "Havalimanı", href: "/hizmetlerimiz/kars-havalimani-taksi", icon: Plane, tag: "Transfer" },
              { title: "Ani Harabeleri", href: "/hizmetlerimiz/ani-harabeleri-ulasim", icon: Building, tag: "Tur" },
              { title: "Çıldır Gölü", href: "/hizmetlerimiz/cildir-golu-ulasim", icon: Mountain, tag: "Tur" },
              { title: "Sarıkamış", href: "/hizmetlerimiz/sarikamis-kayak-merkezi-transfer", icon: Snowflake, tag: "Kayak" },
              { title: "Otogar", href: "/hizmetlerimiz/kars-otogar-taksi", icon: MapPin, tag: "Transfer" },
              { title: "Şehir İçi", href: "/hizmetlerimiz/sehir-ici-taksi", icon: Building, tag: "Taksi" },
            ].map((dest) => (
              <Link key={dest.href} href={dest.href}>
                <div className="group relative flex flex-col items-center p-4 bg-muted/50 rounded-xl hover:bg-primary/5 border border-transparent hover:border-primary/20 transition-all duration-200">
                  <div className="flex items-center justify-center w-11 h-11 bg-primary/10 rounded-xl mb-3 group-hover:bg-primary group-hover:scale-105 transition-all">
                    <dest.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-sm font-semibold text-foreground text-center">{dest.title}</span>
                  <span className="text-[10px] text-muted-foreground font-medium mt-0.5">{dest.tag}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-14 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-sm font-semibold text-primary mb-2 block">Hizmetlerimiz</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Kars{"'"}ta Her Türlü Ulaşım İhtiyacınız İçin</h2>
              <p className="text-muted-foreground max-w-xl">
                Havalimanı transferinden turistik gezi ulaşımına, şehir içi taksiden VIP transfere kadar profesyonel hizmet.
              </p>
            </div>
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link href="/hizmetlerimiz">
                Tüm Hizmetler
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.slice(0, 8).map((service) => {
              const IconComponent = iconMap[service.icon] || MapPin
              return (
                <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                  <Card className="h-full hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border-border/60 group bg-card">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/8 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                          <IconComponent className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-[15px] font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Trust Building */}
      <section className="py-14 lg:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-semibold text-primary mb-2 block">Neden Biz?</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Kars{"'"}ta 10 Yılı Aşkın Güvenilir Hizmet
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Yüzlerce memnun müşterimizle büyüyen ailemiz, Kars ve çevresinde güvenli ulaşımın adresi haline geldi. 
                Yerel esnaf olarak bölgemize hizmet etmekten gurur duyuyoruz.
              </p>
              <div className="space-y-4">
                {[
                  { title: "7/24 Kesintisiz Hizmet", desc: "Gece gündüz, bayram tatili dahil her an ulaşılabilir" },
                  { title: "Bölgeye Hakim Sürücüler", desc: "Kars doğumlu, her yolu bilen deneyimli kadro" },
                  { title: "Temiz ve Bakımlı Araçlar", desc: "Düzenli dezenfekte, klimalı ve konforlu araç filosu" },
                  { title: "Net Fiyat, Sürpriz Yok", desc: "Yola çıkmadan önce fiyat bilgisi, gizli ücret yok" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-[15px]">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Stats Card */}
            <div className="relative">
              <div className="bg-secondary rounded-2xl p-8 lg:p-10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <div className="text-4xl lg:text-5xl font-bold text-primary mb-1">10+</div>
                    <div className="text-sm text-secondary-foreground/70">Yıllık Deneyim</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl lg:text-5xl font-bold text-primary mb-1">10K+</div>
                    <div className="text-sm text-secondary-foreground/70">Mutlu Yolcu</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl lg:text-5xl font-bold text-primary mb-1">4.9</div>
                    <div className="text-sm text-secondary-foreground/70">Müşteri Puanı</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl lg:text-5xl font-bold text-primary mb-1">8dk</div>
                    <div className="text-sm text-secondary-foreground/70">Ort. Varış Süresi</div>
                  </div>
                </div>
                
                {/* Decorative badge */}
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg">
                  <div className="flex items-center gap-1.5">
                    <Award className="h-4 w-4" />
                    <span className="text-sm font-semibold">Güvenilir</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-primary mb-2 block">Müşteri Yorumları</span>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Yolcularımız Ne Diyor?
            </h2>
            <p className="text-muted-foreground">
              Gerçek yolcularımızdan gerçek deneyimler
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-border/50 bg-card">
                <CardContent className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm mb-4 leading-relaxed">&#34;{t.text}&#34;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-muted-foreground">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - High Conversion */}
      <section className="py-12 lg:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl lg:text-3xl font-bold text-secondary-foreground mb-2">
                Kars{"'"}ta Güvenli Yolculuk İçin Hemen Arayın
              </h2>
              <p className="text-secondary-foreground/75 max-w-xl">
                Nereye gitmek isterseniz isteyin, profesyonel sürücülerimiz sizi güvenle ulaştırsın.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="h-12 px-8 text-base font-semibold">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
                <Link href="/iletisim">
                  Mesaj Gönder
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-14 lg:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-sm font-semibold text-primary mb-2 block">SSS</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                Sıkça Sorulan Sorular
              </h2>
              <p className="text-muted-foreground">
                Kars taksi hizmeti hakkında merak edilenler
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.slice(0, 5).map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl px-5 border border-border/50 shadow-sm">
                  <AccordionTrigger className="text-left font-medium py-4 hover:no-underline text-[15px]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 text-sm leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-6">
              <Button asChild variant="ghost" className="text-primary">
                <Link href="/sss">
                  Tüm Soruları Gör
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-14 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-sm font-semibold text-primary mb-2 block">Blog</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">Kars Ulaşım ve Gezi Rehberi</h2>
              <p className="text-muted-foreground">Pratik bilgiler ve yerel öneriler</p>
            </div>
            <Button asChild variant="outline" className="self-start sm:self-auto">
              <Link href="/blog">
                Tüm Yazılar
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group overflow-hidden border-border/60">
                  <div className="h-36 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2 text-[15px]">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO Section - Natural Integration */}
      <section className="py-14 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Kars{"'"}ın Her Noktasına Ulaşım
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Kars şehir merkezi, Harakani Havalimanı, Ani Ören Yeri, Çıldır Gölü, Sarıkamış Cıbıltepe Kayak Merkezi
                ve çevre illere profesyonel transfer hizmeti sunuyoruz. Ardahan, Iğdır ve Erzurum{"'"}a şehirlerarası 
                transfer için de bizi tercih edebilirsiniz.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Kars Havalimanı Transferi", link: "/hizmetlerimiz/kars-havalimani-taksi" },
                { name: "Ani Harabeleri Turu", link: "/hizmetlerimiz/ani-harabeleri-ulasim" },
                { name: "Çıldır Gölü Ulaşımı", link: "/hizmetlerimiz/cildir-golu-ulasim" },
                { name: "Sarıkamış Kayak Transferi", link: "/hizmetlerimiz/sarikamis-kayak-merkezi-transfer" },
                { name: "Kars Otogar Taksi", link: "/hizmetlerimiz/kars-otogar-taksi" },
                { name: "Şehirlerarası Transfer", link: "/hizmetlerimiz/sehirler-arasi-transfer" },
              ].map((item) => (
                <Link 
                  key={item.link} 
                  href={item.link}
                  className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-colors group"
                >
                  <ChevronRight className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
