import Link from "next/link"
import Image from "next/image"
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

// Destination data with images
const destinations = [
  { title: "Kars Havalimanı", href: "/hizmetlerimiz/kars-havalimani-taksi", tag: "Transfer", image: "/images/destinations/kars-airport.jpg" },
  { title: "Ani Harabeleri", href: "/hizmetlerimiz/ani-harabeleri-ulasim", tag: "Tur", image: "/images/destinations/ani-ruins.jpg" },
  { title: "Çıldır Gölü", href: "/hizmetlerimiz/cildir-golu-ulasim", tag: "Tur", image: "/images/destinations/cildir-lake.jpg" },
  { title: "Sarıkamış", href: "/hizmetlerimiz/sarikamis-kayak-merkezi-transfer", tag: "Kayak", image: "/images/destinations/sarikamis-ski.jpg" },
  { title: "Kars Otogar", href: "/hizmetlerimiz/kars-otogar-taksi", tag: "Transfer", image: "/images/destinations/kars-otogar.jpg" },
  { title: "Şehir Merkezi", href: "/hizmetlerimiz/sehir-ici-taksi", tag: "Taksi", image: "/images/destinations/kars-city.jpg" },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Premium & Conversion Focused */}
      <section className="relative bg-secondary overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-secondary/95" />
        
        <div className="container mx-auto px-4 py-12 lg:py-20 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="relative z-10">
              {/* Trust indicator badge */}
              <div className="inline-flex items-center gap-2 bg-primary/15 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-primary/20">
                <span className="flex items-center justify-center w-2 h-2 bg-primary rounded-full animate-pulse" />
                7/24 Aktif - Ortalama Varış 8 dk
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-secondary-foreground mb-5 leading-[1.1] tracking-tight text-balance">
                Kars{"'"}ta Güvenilir ve Konforlu Taksi Hizmeti
              </h1>
              
              <p className="text-lg text-secondary-foreground/75 mb-8 leading-relaxed max-w-xl">
                Havalimanı transferinden Ani Harabeleri{"'"}ne, Çıldır Gölü{"'"}nden Sarıkamış Kayak Merkezi{"'"}ne 
                kadar Kars{"'"}ın her noktasına güvenle ulaştırıyoruz. <strong className="text-secondary-foreground">Tek aramayla kapınızdayız.</strong>
              </p>
              
              {/* Primary CTA Group */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Button asChild size="lg" className="h-14 px-8 text-base font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all rounded-xl">
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                    <Phone className="h-5 w-5 mr-2.5" />
                    Hemen Ara: {siteConfig.phone}
                  </a>
                </Button>
                <Button 
                  asChild 
                  size="lg" 
                  className="h-14 px-8 text-base font-bold bg-white hover:bg-gray-50 text-[#25D366] shadow-lg hover:shadow-xl transition-all rounded-xl border-0"
                >
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi çağırmak istiyorum.`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 mr-2.5" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp ile Ulaş
                  </a>
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-secondary-foreground/10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-secondary-foreground/70 font-medium">4.9/5 Puan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm text-secondary-foreground/70">Sigortalı</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-sm text-secondary-foreground/70">10.000+ Yolcu</span>
                </div>
              </div>
            </div>
            
            {/* Right - Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-50" />
                
                {/* Main image container */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/hero-taxi.jpg"
                    alt="Kars Taksi - Premium Transfer Hizmeti"
                    width={600}
                    height={450}
                    className="w-full h-auto object-cover"
                    priority
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
                </div>
                
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-5 py-3 rounded-xl shadow-xl">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <div>
                      <p className="text-xs opacity-80">Ortalama Varış</p>
                      <p className="text-lg font-bold">8 Dakika</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations - With Images */}
      <section className="py-12 lg:py-16 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-sm font-semibold text-primary mb-1 block">Popüler Destinasyonlar</span>
              <h2 className="text-xl lg:text-2xl font-bold text-foreground">Nereye Gitmek İstiyorsunuz?</h2>
            </div>
            <Link href="/hizmetlerimiz" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1">
              Tüm Rotalar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((dest) => (
              <Link key={dest.href} href={dest.href}>
                <div className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <span className="text-[10px] font-semibold text-primary bg-primary/20 backdrop-blur-sm px-2 py-0.5 rounded-full mb-1.5 inline-block">
                      {dest.tag}
                    </span>
                    <h3 className="text-sm font-bold text-white leading-tight">{dest.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Premium Cards */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.slice(0, 8).map((service) => {
              const IconComponent = iconMap[service.icon] || MapPin
              return (
                <Link key={service.slug} href={`/hizmetlerimiz/${service.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/60 group bg-card overflow-hidden">
                    <CardContent className="p-0">
                      {/* Icon header area */}
                      <div className="bg-gradient-to-br from-muted to-muted/50 p-6 flex items-center justify-center group-hover:from-primary/10 group-hover:to-accent/5 transition-colors">
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
                          <IconComponent className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      {/* Content area */}
                      <div className="p-5">
                        <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {service.shortDescription}
                        </p>
                        <span className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                          Detaylar
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us - With Premium Image */}
      <section className="py-14 lg:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-semibold text-primary mb-2 block">Neden Kars Taksi{"'"}yi Tercih Etmelisiniz?</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Kars{"'"}ta 10 Yılı Aşkın Güvenilir Hizmet
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Yüzlerce memnun müşterimizle büyüyen ailemiz, Kars ve çevresinde güvenli ulaşımın adresi haline geldi. 
                Yerel esnaf olarak bölgemize hizmet etmekten gurur duyuyoruz.
              </p>
              <div className="space-y-5">
                {[
                  { title: "7/24 Kesintisiz Hizmet", desc: "Gece gündüz, bayram tatili dahil her an ulaşılabilir" },
                  { title: "Bölgeye Hakim Sürücüler", desc: "Kars doğumlu, her yolu bilen deneyimli kadro" },
                  { title: "Temiz ve Bakımlı Araçlar", desc: "Düzenli dezenfekte, klimalı ve konforlu araç filosu" },
                  { title: "Net Fiyat, Sürpriz Yok", desc: "Yola çıkmadan önce fiyat bilgisi, gizli ücret yok" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-0.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* CTA */}
              <div className="mt-8 pt-8 border-t border-border">
                <Button asChild size="lg" className="h-12">
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                    <Phone className="h-5 w-5 mr-2" />
                    Hemen Arayın
                  </a>
                </Button>
              </div>
            </div>
            
            {/* Premium Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/professional-driver.jpg"
                  alt="Profesyonel Kars Taksi Sürücüsü"
                  width={600}
                  height={500}
                  className="w-full h-auto object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
                
                {/* Stats overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">10+</div>
                        <div className="text-xs text-muted-foreground">Yıl</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">10K+</div>
                        <div className="text-xs text-muted-foreground">Yolcu</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">4.9</div>
                        <div className="text-xs text-muted-foreground">Puan</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">8dk</div>
                        <div className="text-xs text-muted-foreground">Varış</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative badge */}
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-5 py-3 rounded-xl shadow-xl">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  <span className="font-bold">Güvenilir</span>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-border/50 bg-card hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm mb-5 leading-relaxed">&#34;{t.text}&#34;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 lg:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl lg:text-3xl font-bold text-secondary-foreground mb-3">
                Kars{"'"}ta Güvenli Yolculuk İçin Hemen Arayın
              </h2>
              <p className="text-secondary-foreground/75 max-w-xl">
                Nereye gitmek isterseniz isteyin, profesyonel sürücülerimiz sizi güvenle ulaştırsın.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="h-13 px-8 text-base font-bold">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 px-8 text-base font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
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
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl px-6 border border-border/50 shadow-sm">
                  <AccordionTrigger className="text-left font-semibold py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-8">
              <Button asChild variant="outline" size="lg">
                <Link href="/sss">
                  Tüm Soruları Gör
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview - With Images */}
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden border-border/60">
                  {/* Image area */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                    <Image
                      src={i === 0 ? "/images/blog/kars-travel.jpg" : "/images/blog/kars-winter.jpg"}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-semibold text-white bg-primary/90 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2 text-lg">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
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
    </>
  )
}
