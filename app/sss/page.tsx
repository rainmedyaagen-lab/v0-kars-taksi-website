import type { Metadata } from "next"
import Link from "next/link"
import { Phone, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig, faqs } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description: "Kars Taksi hakkında sıkça sorulan sorular ve cevapları. Havalimanı transferi, fiyatlar, ödeme yöntemleri, rezervasyon ve daha fazlası.",
}

const additionalFaqs = [
  {
    question: "Kredi kartı ile ödeme yapabilir miyim?",
    answer: "Evet, araçlarımızda nakit ve kredi kartı ile ödeme yapabilirsiniz. Kurumsal müşterilerimiz için faturalı ödeme seçeneği de mevcuttur.",
  },
  {
    question: "Çocuk koltuğu talep edebilir miyim?",
    answer: "Evet, önceden bildirmeniz halinde çocuk koltuğu temin edebiliriz. Rezervasyon yaparken veya ararken bu talebinizi iletmeniz yeterli.",
  },
  {
    question: "Sarıkamış Kayak Merkezi'ne ne kadar sürede ulaşırım?",
    answer: "Kars merkezden Sarıkamış Cıbıltepe Kayak Merkezi'ne yaklaşık 45-50 dakikada ulaşabilirsiniz. Kış koşullarına göre bu süre değişebilir.",
  },
  {
    question: "Grup transferi yapıyor musunuz?",
    answer: "Evet, minivan araçlarımızla 6-8 kişilik grup transferleri yapabiliyoruz. Daha büyük gruplar için birden fazla araç organize edebiliriz.",
  },
  {
    question: "Ani Harabeleri'ne gidiş-dönüş tur düzenliyor musunuz?",
    answer: "Evet, Ani Harabeleri'ne gidiş-dönüş tur hizmeti sunuyoruz. Bekleme süresi dahil sabit fiyat ile hizmet veriyoruz. Sürücümüz size bölge hakkında bilgi verebilir.",
  },
  {
    question: "WhatsApp üzerinden nasıl rezervasyon yaparım?",
    answer: `WhatsApp'tan ${siteConfig.phone} numarasına mesaj atarak tarih, saat, kalkış ve varış noktalarınızı belirtmeniz yeterli. Size hızlıca onay ve fiyat bilgisi döneceğiz.`,
  },
  {
    question: "Çıldır Gölü'ne kış aylarında transfer yapıyor musunuz?",
    answer: "Evet, kış aylarında da Çıldır Gölü'ne transfer yapıyoruz. Atlı kızak turu için gidecekseniz size eşlik edebilir ve bekleyebiliriz.",
  },
  {
    question: "Uçuşum rötar yaparsa ne olur?",
    answer: "Havalimanı transferlerinde uçuşunuzu takip ediyoruz. Rötar durumunda yeni varış saatinize göre sizi karşılıyoruz, ek ücret talep etmiyoruz.",
  },
  {
    question: "Fiyatlarınız sabit mi yoksa taksimetre mi kullanıyorsunuz?",
    answer: "Şehir içi kısa mesafelerde taksimetre kullanıyoruz. Havalimanı transferi ve turistik turlar için önceden belirlenen sabit fiyatlarla hizmet veriyoruz.",
  },
  {
    question: "Araçlarınız kaç yılık?",
    answer: "Filomuz maksimum 5 yaşında araçlardan oluşmaktadır. Tüm araçlarımız düzenli bakımdan geçer, temiz ve konforludur.",
  },
]

const allFaqs = [...faqs, ...additionalFaqs]

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <PageBreadcrumb items={[{ label: "Sıkça Sorulan Sorular" }]} />
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                <HelpCircle className="h-7 w-7 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
              Sıkça Sorulan Sorular
            </h1>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed">
              Kars Taksi hizmetlerimiz hakkında merak edilenleri derledik. Sorunuzun cevabını 
              bulamazsanız bizi arayın, yardımcı olalım.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {allFaqs.map((faq, i) => (
                <AccordionItem 
                  key={i} 
                  value={`faq-${i}`} 
                  className="bg-muted rounded-xl px-6 border-0"
                >
                  <AccordionTrigger className="text-left font-medium py-5 hover:no-underline text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Başka Sorunuz mu Var?
            </h2>
            <p className="text-secondary-foreground/80 mb-8">
              Cevabını bulamadığınız sorularınız için bizi arayın veya WhatsApp{"'"}tan yazın. 
              7/24 yardımcı olmaktan mutluluk duyarız.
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
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, bir sorum var.`}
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
            <p className="text-secondary-foreground/60 text-sm mt-6">
              İletişim sayfamıza da göz atabilirsiniz:{" "}
              <Link href="/iletisim" className="text-primary hover:underline">
                İletişim
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
