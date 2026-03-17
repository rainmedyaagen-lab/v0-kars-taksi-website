import { Metadata } from 'next'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Lock, Database, UserCheck, Mail } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Gizlilik Politikasi',
  description: 'Kars Taksi gizlilik politikasi. Kisisel verilerinizin nasil korunduğu hakkinda bilgi edinin.',
}

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: Database,
      title: 'Toplanan Bilgiler',
      content: [
        'Ad, soyad ve iletisim bilgileriniz (telefon, e-posta)',
        'Transfer taleplerinizle ilgili konum bilgileri',
        'Hizmet gecmisiniz ve tercihleriniz',
        'Web sitemizi ziyaretinizle ilgili teknik bilgiler (IP adresi, tarayici bilgisi)',
      ],
    },
    {
      icon: Eye,
      title: 'Bilgilerin Kullanimi',
      content: [
        'Taksi ve transfer hizmetlerimizi sunmak',
        'Rezervasyonlarinizi yonetmek ve onaylamak',
        'Sizinle iletisim kurmak ve bilgilendirmek',
        'Hizmet kalitemizi gelistirmek',
        'Yasal yukumluluklerimizi yerine getirmek',
      ],
    },
    {
      icon: Lock,
      title: 'Bilgi Guvenligi',
      content: [
        'Verileriniz sifrelenmis baglantılar uzerinden iletilir',
        'Guvenli sunucularda muhafaza edilir',
        'Yalnizca yetkili personel erisebilir',
        'Duzenli guvenlik kontrolleri yapilir',
      ],
    },
    {
      icon: UserCheck,
      title: 'Haklariniz',
      content: [
        'Kisisel verilerinize erisim talep etme',
        'Yanlis bilgilerin duzeltilmesini isteme',
        'Verilerinizin silinmesini talep etme',
        'Veri islemesine itiraz etme',
        'Veri tasinabilirligi talep etme',
      ],
    },
  ]

  return (
    <>
      <PageBreadcrumb 
        items={[{ label: 'Gizlilik Politikasi' }]} 
        title="Gizlilik Politikasi"
        description="Kisisel verilerinizin korunmasi bizim icin onceliklidir"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-secondary mb-3">Gizliliginiz Bizim Icin Onemli</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Kars Taksi olarak, musterilerimizin gizliligine ve kisisel verilerinin 
                      korunmasina buyuk onem veriyoruz. Bu gizlilik politikasi, hangi bilgileri 
                      topladigimizi, bu bilgileri nasil kullandigimizi ve korudugumuzu aciklamaktadir. 
                      6698 sayili Kisisel Verilerin Korunmasi Kanunu (KVKK) kapsaminda haklariniz 
                      guvence altindadir.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sections */}
            <div className="space-y-6">
              {sections.map((section, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <section.icon className="w-5 h-5 text-primary" />
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Cookie Policy */}
            <Card className="mt-8 border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Cerez Politikasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Web sitemiz, deneyiminizi iyilestirmek icin cerezler kullanmaktadir. Cerezler, 
                  tarayiciniza kaydedilen kucuk metin dosyalaridir ve siteyi nasil kullandiginizi 
                  anlamamiza yardimci olur.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Kullanilan Cerez Turleri:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>- Zorunlu cerezler: Sitenin calisması icin gerekli</li>
                    <li>- Analiz cerezleri: Site kullanimini anlamamiza yardimci olur</li>
                    <li>- Tercih cerezleri: Ayarlarinizi hatirlamamizi saglar</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="mt-8 bg-secondary border-0">
              <CardContent className="p-8 text-center">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-secondary-foreground mb-3">
                  Sorulariniz mi Var?
                </h3>
                <p className="text-secondary-foreground/80 mb-4">
                  Gizlilik politikamiz veya kisisel verileriniz hakkinda sorulariniz icin 
                  bizimle iletisime gecebilirsiniz.
                </p>
                <p className="text-secondary-foreground">
                  <strong>E-posta:</strong> {siteConfig.email}
                </p>
                <p className="text-secondary-foreground">
                  <strong>Telefon:</strong> {siteConfig.phone}
                </p>
              </CardContent>
            </Card>

            {/* Last Updated */}
            <p className="text-center text-sm text-muted-foreground mt-8">
              Son guncelleme: Ocak 2024
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
