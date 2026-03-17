import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, CheckCircle, ChevronRight, Clock, Shield, MapPin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig, services } from "@/lib/site-config"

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
    title: service.title,
    description: service.description,
  }
}

// Service-specific FAQ data
const serviceFaqs: Record<string, Array<{ question: string; answer: string }>> = {
  "kars-havalimani-taksi": [
    { question: "Havalimanından şehir merkezine ne kadar sürer?", answer: "Kars Harakani Havalimanı'ndan şehir merkezine yaklaşık 10-15 dakika sürmektedir." },
    { question: "Uçuş rötarında bekleme ücreti var mı?", answer: "Hayır, uçuşunuzu takip ediyoruz ve rötar durumunda ek ücret almadan bekliyoruz." },
    { question: "Karşılama hizmeti nasıl oluyor?", answer: "İsminizin yazılı olduğu tabelayla varış kapısında sizi karşılıyoruz." },
  ],
  "ani-harabeleri-ulasim": [
    { question: "Ani Harabeleri'ne ne kadar sürede ulaşırız?", answer: "Kars merkezden Ani'ye yaklaşık 45-50 dakikada ulaşabilirsiniz." },
    { question: "Bekleme süresi dahil mi?", answer: "Evet, tur paketlerimizde bekleme süresi dahildir. Ani'yi rahatça gezebilirsiniz." },
    { question: "Giriş ücreti transfer fiyatına dahil mi?", answer: "Hayır, müze giriş ücreti ayrıca ödenir. Transfer ücreti sadece ulaşımı kapsar." },
  ],
  "cildir-golu-ulasim": [
    { question: "Çıldır Gölü'ne ne kadar sürer?", answer: "Kars merkezden Çıldır Gölü'ne yaklaşık 1 saat 15 dakika sürmektedir." },
    { question: "Kışın atlı kızak turu için transfer yapıyor musunuz?", answer: "Evet, kış aylarında atlı kızak turu için transfer yapıyoruz. Bekleme süresi dahildir." },
    { question: "Hangi mevsim gidilmeli?", answer: "Çıldır Gölü her mevsim farklı bir güzellik sunar. Kışın atlı kızak, yazın tekne turu yapılabilir." },
  ],
  "sarikamis-kayak-merkezi-transfer": [
    { question: "Kayak ekipmanları için yer var mı?", answer: "Evet, araçlarımızda kayak ve snowboard ekipmanları için yeterli alan mevcuttur." },
    { question: "Kış lastikleri takılı mı?", answer: "Evet, kış aylarında tüm araçlarımızda kış lastikleri takılıdır." },
    { question: "Kayak merkezi kaça kadar açık?", answer: "Cıbıltepe Kayak Merkezi genellikle 17:00'ye kadar açıktır. Dönüş saatinizi bize bildirmeniz yeterli." },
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

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <PageBreadcrumb 
            items={[
              { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
              { label: service.title }
            ]} 
          />
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
              {service.title}
            </h1>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </Button>
              <Button asChild size="lg" className="gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, ${service.title} hizmeti hakkında bilgi almak istiyorum.`}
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

      {/* Features */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
                Hizmet Özellikleri
              </h2>
              <div className="space-y-4">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-primary/5 border-0">
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground">7/24 Hizmet</p>
                  <p className="text-sm text-muted-foreground">Her an ulaşılabilir</p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-0">
                <CardContent className="p-6 text-center">
                  <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground">Güvenli Yolculuk</p>
                  <p className="text-sm text-muted-foreground">Sigortalı araçlar</p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-0">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground">Profesyonel Ekip</p>
                  <p className="text-sm text-muted-foreground">Deneyimli sürücüler</p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-0">
                <CardContent className="p-6 text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground">Bölge Hakimiyeti</p>
                  <p className="text-sm text-muted-foreground">Kars uzmanı</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 text-center">
              Bu Hizmet Kimler İçin?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Kars'ı ziyaret eden turistler",
                "İş seyahati yapan profesyoneller",
                "Havalimanından transfer ihtiyacı olanlar",
                "Aileler ve gruplar",
                "Özel etkinliklere katılacaklar",
                "Günübirlik tur yapmak isteyenler",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-background p-4 rounded-xl">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center">
              Sıkça Sorulan Sorular
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, i) => (
                <AccordionItem 
                  key={i} 
                  value={`faq-${i}`} 
                  className="bg-muted rounded-xl px-6 border-0"
                >
                  <AccordionTrigger className="text-left font-medium py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">
            İlgili Hizmetler
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((relService) => (
              <Link key={relService!.slug} href={`/hizmetlerimiz/${relService!.slug}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {relService!.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {relService!.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-sm font-medium text-primary">
                      Detaylı Bilgi <ChevronRight className="h-4 w-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              {service.title} İçin Hemen Arayın
            </h2>
            <p className="text-secondary-foreground/80 mb-8">
              Fiyat bilgisi ve rezervasyon için bizi arayın veya WhatsApp{"'"}tan ulaşın.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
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
