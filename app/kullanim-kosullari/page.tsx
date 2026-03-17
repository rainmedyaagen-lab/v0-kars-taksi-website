import { Metadata } from 'next'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, AlertCircle, CreditCard, Clock, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Kullanim Kosullari',
  description: 'Kars Taksi hizmet kullanim kosullari ve sartlari.',
}

export default function TermsPage() {
  const sections = [
    {
      icon: FileText,
      title: 'Genel Kosullar',
      content: [
        'Bu web sitesini kullanarak asagidaki kosullari kabul etmis sayilirsiniz.',
        'Hizmetlerimiz Kars ili ve cevre illerde gecerlidir.',
        'Rezervasyonlar musaitlik durumuna gore onaylanir.',
        'Fiyatlar onceden haber verilmeksizin degisebilir.',
        '18 yas altindaki yolcular ebeveyn veya vasi esliginde seyahat etmelidir.',
      ],
    },
    {
      icon: CreditCard,
      title: 'Odeme Kosullari',
      content: [
        'Odeme nakit veya kredi karti ile yapilabilir.',
        'Havaalani transferlerinde on odeme talep edilebilir.',
        'Faturali odeme secenegi kurumsal musteriler icin mevcuttur.',
        'Iptal durumunda on odeme iadeleri 7 is gunu icerisinde yapilir.',
        'Ekstra bekleme sureleri ucretlendirilebilir.',
      ],
    },
    {
      icon: Clock,
      title: 'Rezervasyon ve Iptal',
      content: [
        'Rezervasyonlar en az 2 saat oncesinden yapilmalidir.',
        'Havaalani transferleri icin en az 24 saat onceden rezervasyon onerilir.',
        'Ucretsiz iptal: Planlanan seyahatten 4 saat oncesine kadar.',
        '4 saatten az kalan iptallerde %50 iptal ucreti uygulanabilir.',
        'Gelmeme durumunda tam ucret tahsil edilir.',
      ],
    },
    {
      icon: MapPin,
      title: 'Seyahat Kurallari',
      content: [
        'Tum yolcular emniyet kemeri takmakla yukumludur.',
        'Araclarda sigara icmek kesinlikle yasaktir.',
        'Yasa disi madde tasimak veya kullanmak yasaktir.',
        'Soforlere karsi saygili davranis beklenmektedir.',
        'Esya hasari durumunda yolcu sorumlu tutulacaktir.',
      ],
    },
    {
      icon: AlertCircle,
      title: 'Sorumluluk Siniri',
      content: [
        'Trafik, hava kosullari veya diger mucbir sebeplerden kaynaklanan gecikmelerde sorumluluk kabul edilmez.',
        'Aracta unutulan esyalarin bulunmasi garanti edilemez.',
        'Degerli esyalarinizi yaninizda tasimaniz onerilir.',
        'Kaza durumunda yasal sorumluluklar sigorta kapsaminda karsilanir.',
        'Hizmet kesintileri icin onceden bilgilendirme yapilmaya calisilir.',
      ],
    },
  ]

  return (
    <>
      <PageBreadcrumb 
        items={[{ label: 'Kullanim Kosullari' }]} 
        title="Kullanim Kosullari"
        description="Hizmetlerimizi kullanirken gecerli olan kosullar ve sartlar"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="mb-8 border-0 shadow-lg bg-primary/5">
              <CardContent className="p-8">
                <p className="text-foreground leading-relaxed">
                  Kars Taksi hizmetlerini kullanarak asagidaki kullanim kosullarini okudugunuzu, 
                  anladiginizi ve kabul ettiginizi beyan etmis olursunuz. Bu kosullar, sizinle 
                  aramizda yasal baglayici bir sozlesme olusturmaktadir. Lutfen dikkatlice okuyunuz.
                </p>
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
                      {index + 1}. {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-primary font-bold">{index + 1}.{idx + 1}</span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Terms */}
            <Card className="mt-8 border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Ek Hukumler</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Uyusmazlik Cozumu:</strong> Bu kosullardan 
                  dogan uyusmazliklarda Kars Mahkemeleri ve Icra Daireleri yetkilidir.
                </p>
                <p>
                  <strong className="text-foreground">Degisiklikler:</strong> Kars Taksi, bu 
                  kullanim kosullarini onceden haber vermeksizin degistirme hakkini sakli tutar. 
                  Degisiklikler web sitesinde yayinlandigi tarihte yururluge girer.
                </p>
                <p>
                  <strong className="text-foreground">Gecerlilik:</strong> Bu kosullarin herhangi 
                  bir maddesinin gecersiz sayilmasi, diger maddelerin gecerliligini etkilemez.
                </p>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="mt-8 bg-secondary border-0">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <Phone className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-secondary-foreground mb-2">
                      Sorulariniz icin Bize Ulasin
                    </h3>
                    <p className="text-secondary-foreground/80 mb-4">
                      Kullanim kosullari hakkinda sorulariniz veya aciklamaya ihtiyaciniz varsa, 
                      bizimle iletisime gecmekten cekinmeyin.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a 
                        href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                        className="text-primary font-semibold hover:underline"
                      >
                        {siteConfig.phone}
                      </a>
                      <a 
                        href={`mailto:${siteConfig.email}`}
                        className="text-primary font-semibold hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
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
