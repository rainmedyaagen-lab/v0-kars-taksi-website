import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, CheckCircle, ChevronRight, Clock, Shield, MapPin, Users, Star, ArrowRight, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig, services, blogPosts } from "@/lib/site-config"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  
  if (!service) {
    return { title: "Hizmet Bulunamadı" }
  }

  return {
    title: `${service.title} | Güvenilir Transfer Hizmeti`,
    description: service.description,
    openGraph: {
      title: `${service.title} - Kars Taksi`,
      description: service.description,
    },
  }
}

// Service-specific FAQ data
const serviceFaqs: Record<string, Array<{ question: string; answer: string }>> = {
  "kars-havalimani-taksi": [
    { question: "Havalimanından şehir merkezine ne kadar sürer?", answer: "Kars Harakani Havalimanı'ndan şehir merkezine yaklaşık 10-15 dakika sürmektedir. Trafik durumuna göre bu süre değişebilir." },
    { question: "Uçuş rötarında bekleme ücreti var mı?", answer: "Hayır, uçuşunuzu takip ediyoruz ve rötar durumunda ek ücret almadan bekliyoruz. Sizi karşılayacağımızdan emin olabilirsiniz." },
    { question: "Karşılama hizmeti nasıl oluyor?", answer: "İsminizin yazılı olduğu tabelayla varış kapısında sizi karşılıyoruz. Bagajınızla ilgili de yardımcı oluyoruz." },
    { question: "Gece uçuşları için transfer var mı?", answer: "Evet, 7/24 hizmet veriyoruz. Gece geç saatlerde veya sabahın erken saatlerinde de transfer hizmeti alabilirsiniz." },
  ],
  "ani-harabeleri-ulasim": [
    { question: "Ani Harabeleri'ne ne kadar sürede ulaşırız?", answer: "Kars merkezden Ani'ye yaklaşık 45-50 dakikada ulaşabilirsiniz. Yol boyunca manzara eşliğinde keyifli bir yolculuk sizi bekliyor." },
    { question: "Bekleme süresi dahil mi?", answer: "Evet, tur paketlerimizde 2-3 saatlik bekleme süresi dahildir. Ani'yi rahatça gezebilir, fotoğraf çekebilirsiniz." },
    { question: "En iyi ziyaret zamanı ne zaman?", answer: "Mayıs-Ekim arası ideal dönemdir. Gün batımı saatleri özellikle fotoğraf için harikadır." },
    { question: "Rehberlik hizmeti var mı?", answer: "Şoförlerimiz bölgeyi iyi tanır ve temel bilgiler verebilir. Profesyonel rehberlik için önceden bilgi verirseniz ayarlayabiliriz." },
  ],
  "cildir-golu-ulasim": [
    { question: "Çıldır Gölü'ne ne kadar sürer?", answer: "Kars merkezden Çıldır Gölü'ne yaklaşık 1 saat 15 dakika sürmektedir. Yol boyunca muhteşem doğa manzaraları sizi bekliyor." },
    { question: "Kışın atlı kızak turu için transfer yapıyor musunuz?", answer: "Evet, kış aylarında atlı kızak turu için transfer yapıyoruz. Araçlarımız kış koşullarına uygundur." },
    { question: "Hangi mevsim gidilmeli?", answer: "Çıldır Gölü her mevsim farklı bir güzellik sunar. Kışın atlı kızak, yazın tekne turu yapılabilir. Kış ayları özellikle ilgi çekicidir." },
    { question: "Yemek molası verebilir miyiz?", answer: "Tabii ki! Çıldır'da taze balık yiyebileceğiniz restoranlar var. Bekleme süremize dahil edebiliriz." },
  ],
  "sarikamis-kayak-merkezi-transfer": [
    { question: "Kayak ekipmanları için yer var mı?", answer: "Evet, araçlarımızda kayak ve snowboard ekipmanları için geniş bagaj alanı mevcuttur." },
    { question: "Kış lastikleri takılı mı?", answer: "Evet, kış aylarında tüm araçlarımızda kış lastikleri ve gerektiğinde zincir kullanıyoruz. Güvenliğiniz önceliğimiz." },
    { question: "Kayak merkezi kaça kadar açık?", answer: "Cıbıltepe Kayak Merkezi genellikle 17:00'ye kadar açıktır. Dönüş saatinizi bize bildirmeniz yeterli." },
    { question: "Grup transferi yapıyor musunuz?", answer: "Evet, 6-8 kişilik gruplar için minivan araçlarımız mevcuttur. Grup indirimi de uyguluyoruz." },
  ],
}

// Service-specific related services
const relatedServices: Record<string, string[]> = {
  "kars-havalimani-taksi": ["kars-havalimani-transfer", "kars-merkez-taksi", "otel-transferi"],
  "kars-havalimani-transfer": ["kars-havalimani-taksi", "sehirler-arasi-transfer", "kurumsal-transfer-hizmeti"],
  "ani-harabeleri-ulasim": ["turistik-gezi-ulasimi", "cildir-golu-ulasim", "kars-merkez-taksi"],
  "cildir-golu-ulasim": ["ani-harabeleri-ulasim", "sarikamis-ulasim", "turistik-gezi-ulasimi"],
  "sarikamis-kayak-merkezi-transfer": ["sarikamis-ulasim", "otel-transferi", "sehirler-arasi-transfer"],
  "kars-taksi": ["kars-merkez-taksi", "kars-7-24-taksi", "sehir-ici-taksi"],
}

// Related blog posts by service
const relatedBlogPosts: Record<string, string[]> = {
  "kars-havalimani-taksi": ["kars-havalimanindan-sehir-merkezine-ulasim"],
  "ani-harabeleri-ulasim": ["ani-harabeleri-nasil-gidilir"],
  "cildir-golu-ulasim": ["cildir-golu-ulasim-rehberi"],
  "sarikamis-kayak-merkezi-transfer": ["sarikamis-kayak-merkezi-transfer-rehberi"],
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  const faqs = serviceFaqs[slug] || [
    { question: `${service.title} hizmeti nasıl çalışıyor?`, answer: `Telefonla veya WhatsApp üzerinden rezervasyon yapabilirsiniz. Belirlenen saatte sizi alır ve güvenle varış noktanıza ulaştırırız.` },
    { question: "Ödeme nasıl yapılır?", answer: "Nakit veya kredi kartı ile ödeme yapabilirsiniz. Kurumsal müşterilerimiz için faturalı ödeme imkanı mevcuttur." },
    { question: "İptal koşulları nelerdir?", answer: "Transferden en az 2 saat önce iptal etmeniz durumunda ücret talep edilmez." },
  ]

  const related = (relatedServices[slug] || services.slice(0, 3).map(s => s.slug))
    .map(relSlug => services.find(s => s.slug === relSlug))
    .filter(Boolean)
    .slice(0, 3)

  const relatedPosts = (relatedBlogPosts[slug] || [])
    .map(postSlug => blogPosts.find(p => p.slug === postSlug))
    .filter(Boolean)
    .slice(0, 2)

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-10 lg:py-16">
        <div className="container mx-auto px-4">
          <PageBreadcrumb 
            items={[
              { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
              { label: service.title }
            ]} 
          />
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4 tracking-tight">
                {service.title}
              </h1>
              <p className="text-lg text-secondary-foreground/75 leading-relaxed mb-6">
                {service.description}
              </p>
              
              {/* Feature tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {service.features.map((feature, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 bg-secondary-foreground/10 text-secondary-foreground/90 px-3 py-1.5 rounded-full text-sm font-medium">
                    <CheckCircle className="h-3.5 w-3.5 text-primary" />
                    {feature}
                  </span>
                ))}
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="h-12 px-6 text-base font-semibold shadow-lg">
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                    <Phone className="h-5 w-5 mr-2" />
                    Hemen Ara
                  </a>
                </Button>
                <Button asChild size="lg" className="h-12 px-6 text-base font-semibold bg-[#25D366] hover:bg-[#1da851] text-white">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, ${service.title} hizmeti hakkında bilgi almak istiyorum.`}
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
            </div>
            
            {/* Trust Card */}
            <div className="hidden lg:block">
              <div className="bg-secondary-foreground/5 rounded-2xl p-6 border border-secondary-foreground/10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-secondary-foreground/5 rounded-xl">
                    <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-secondary-foreground">7/24</p>
                    <p className="text-xs text-secondary-foreground/60">Her An Ulaşılabilir</p>
                  </div>
                  <div className="text-center p-4 bg-secondary-foreground/5 rounded-xl">
                    <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-secondary-foreground">Sigortalı</p>
                    <p className="text-xs text-secondary-foreground/60">Güvenli Yolculuk</p>
                  </div>
                  <div className="text-center p-4 bg-secondary-foreground/5 rounded-xl">
                    <Star className="h-8 w-8 text-primary fill-primary mx-auto mb-2" />
                    <p className="font-semibold text-secondary-foreground">4.9/5</p>
                    <p className="text-xs text-secondary-foreground/60">Müşteri Puanı</p>
                  </div>
                  <div className="text-center p-4 bg-secondary-foreground/5 rounded-xl">
                    <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-secondary-foreground">10K+</p>
                    <p className="text-xs text-secondary-foreground/60">Mutlu Yolcu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-6">
                Hizmet Detayları
              </h2>
              
              {/* Who is this for */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Bu Hizmet Kimler İçin?</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Kars'ı ziyaret eden turistler",
                    "İş seyahati yapan profesyoneller",
                    "Havalimanından transfer ihtiyacı olanlar",
                    "Aileler ve gruplar",
                    "Özel etkinliklere katılacaklar",
                    "Günübirlik tur yapmak isteyenler",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-muted/50 p-3 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Nasıl Çalışır?</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "Bizi Arayın", desc: "Telefon veya WhatsApp ile iletişime geçin" },
                    { step: "2", title: "Detayları Paylaşın", desc: "Tarih, saat ve varış noktanızı belirtin" },
                    { step: "3", title: "Onay Alın", desc: "Fiyat bilgisi ve onay alın" },
                    { step: "4", title: "Yola Çıkın", desc: "Belirlenen saatte sizi alalım" },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-primary-foreground">{item.step}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Sıkça Sorulan Sorular</h3>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqs.map((faq, i) => (
                    <AccordionItem 
                      key={i} 
                      value={`faq-${i}`} 
                      className="bg-muted/50 rounded-lg px-4 border-0"
                    >
                      <AccordionTrigger className="text-left font-medium py-4 hover:no-underline text-sm">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4 text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-4">
                  <Link href="/sss" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                    Tüm soruları gör
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Quick Contact Card */}
              <div className="sticky top-20">
                <Card className="border-primary/20 shadow-lg mb-6">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Headphones className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Hızlı İletişim</p>
                        <p className="text-xs text-muted-foreground">Anında cevap alın</p>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <Button asChild className="w-full h-11 font-semibold">
                        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                          <Phone className="h-4 w-4 mr-2" />
                          {siteConfig.phone}
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="w-full h-11 font-semibold border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366] hover:text-white">
                        <a
                          href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, ${service.title} için fiyat bilgisi alabilir miyim?`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4 mr-2" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          WhatsApp ile Yaz
                        </a>
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      Ortalama cevap süresi: 2 dakika
                    </p>
                  </CardContent>
                </Card>

                {/* Related Blog Posts */}
                {relatedPosts.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3 text-sm">İlgili Yazılar</h4>
                    <div className="space-y-2">
                      {relatedPosts.map((post) => (
                        <Link 
                          key={post!.slug}
                          href={`/blog/${post!.slug}`}
                          className="block p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                        >
                          <p className="text-sm font-medium text-foreground line-clamp-2 mb-1">{post!.title}</p>
                          <p className="text-xs text-muted-foreground">{post!.readTime}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related Services */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3 text-sm">İlgili Hizmetler</h4>
                  <div className="space-y-2">
                    {related.map((relService) => (
                      <Link 
                        key={relService!.slug} 
                        href={`/hizmetlerimiz/${relService!.slug}`}
                        className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors group"
                      >
                        <ChevronRight className="h-4 w-4 text-primary" />
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors">{relService!.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 lg:py-14 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h2 className="text-xl lg:text-2xl font-bold text-secondary-foreground mb-2">
                {service.title} İçin Hemen Arayın
              </h2>
              <p className="text-secondary-foreground/70">
                Fiyat bilgisi ve rezervasyon için bizi arayın veya WhatsApp{"'"}tan yazın.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="h-11 px-6 font-semibold">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6 font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
                <Link href="/iletisim">
                  İletişim Formu
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-6">
            Diğer Hizmetlerimiz
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.filter(s => s.slug !== slug).slice(0, 4).map((otherService) => (
              <Link key={otherService.slug} href={`/hizmetlerimiz/${otherService.slug}`}>
                <Card className="h-full hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group border-border/60">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors text-sm">
                      {otherService.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {otherService.shortDescription}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Button asChild variant="ghost" className="text-primary">
              <Link href="/hizmetlerimiz">
                Tüm Hizmetleri Gör
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
