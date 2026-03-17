import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Shield, Clock, Users, Target, Award, MapPin, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Kars Taksi olarak 10 yılı aşkın tecrübemizle Kars ve çevresinde güvenilir, konforlu taksi ve transfer hizmeti sunuyoruz. Profesyonel ekibimizi tanıyın.",
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <PageBreadcrumb items={[{ label: "Hakkımızda" }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
              Kars{"'"}ın Güvenilir Taksi ve Transfer Markası
            </h1>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed">
              10 yılı aşkın tecrübemizle Kars ve çevresinde profesyonel taksi ve transfer hizmeti sunuyoruz. 
              Müşteri memnuniyeti odaklı yaklaşımımız ve bölgeye hakim deneyimli kadromuzla 
              güvenli yolculuklar sağlıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Hikayemiz
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Kars Taksi, 2014 yılında küçük bir aile işletmesi olarak yola çıktı. Amacımız basitti: 
                  Kars halkına ve şehrimizi ziyaret eden misafirlerimize güvenilir, konforlu ve profesyonel 
                  ulaşım hizmeti sunmak.
                </p>
                <p>
                  Yıllar içinde büyüyen ekibimiz ve genişleyen araç filomuzla birlikte, bugün Kars{"'"}ın 
                  en tercih edilen taksi ve transfer hizmeti olduk. Havalimanı transferlerinden turistik 
                  gezi ulaşımına, şehir içi taksiden şehirlerarası transferlere kadar geniş bir hizmet 
                  yelpazesi sunuyoruz.
                </p>
                <p>
                  Bizi farklı kılan, sadece ulaşım hizmeti sunmak değil; misafirlerimize Kars{"'"}ın 
                  eşsiz güzelliklerini keşfetmeleri için rehberlik etmek. Sürücülerimiz bölgeyi 
                  çok iyi tanır ve yolculuk boyunca tarihi ve doğal güzellikler hakkında bilgi paylaşır.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold mb-2">10+</p>
                  <p className="text-primary-foreground/80">Yıllık Deneyim</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold mb-2">15+</p>
                  <p className="text-secondary-foreground/80">Araç Filosu</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold mb-2">20+</p>
                  <p className="text-secondary-foreground/80">Profesyonel Sürücü</p>
                </CardContent>
              </Card>
              <Card className="bg-muted">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold text-foreground mb-2">50K+</p>
                  <p className="text-muted-foreground">Mutlu Müşteri</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Misyonumuz</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Kars ve çevresinde yaşayanlara ve ziyaretçilere güvenli, konforlu ve uygun fiyatlı 
                  ulaşım hizmeti sunmak. Müşteri memnuniyetini her şeyin üstünde tutarak, ulaşım 
                  deneyimini kolaylaştırmak ve keyifli hale getirmek.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Award className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Vizyonumuz</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Doğu Anadolu Bölgesi{"'"}nin en güvenilir ve tercih edilen taksi ve transfer markası 
                  olmak. Teknoloji ile bütünleşik, çevre dostu araç filosu ve profesyonel hizmet 
                  anlayışıyla sektörde öncü olmak.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Local Expertise */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Yerel Uzmanlığın Önemi
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kars{"'"}ta ulaşım, bölgeyi iyi tanımayı gerektirir. İşte bu yüzden yerel uzmanlık çok önemli.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: "Bölgeyi Tanıma",
                desc: "Sürücülerimiz Kars'ın her köşesini, her yolunu tanır. Ani Harabeleri'nden Çıldır Gölü'ne, Sarıkamış'tan şehir merkezine en hızlı ve güvenli rotaları bilirler.",
              },
              {
                icon: Shield,
                title: "Kış Koşullarına Hakimiyet",
                desc: "Kars'ın zorlu kış koşullarında güvenli sürüş deneyimi çok önemlidir. Ekibimiz karlı ve buzlu yollarda deneyimli, tüm araçlarımız kış lastikli.",
              },
              {
                icon: Users,
                title: "Kültürel Bilgi",
                desc: "Turistik bölgelere transfer sırasında sürücülerimiz tarihi ve kültürel bilgiler paylaşır. Yolculuğunuz bir keşif turuna dönüşür.",
              },
            ].map((item, i) => (
              <Card key={i} className="border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Değerlerimiz
            </h2>
            <p className="text-secondary-foreground/80 max-w-2xl mx-auto">
              Her yolculukta bu değerleri yaşatıyoruz.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Güvenlik", desc: "Her şeyin üstünde güvenliğiniz" },
              { icon: Clock, title: "Dakiklik", desc: "Zamanında varış garantisi" },
              { icon: Users, title: "Profesyonellik", desc: "Eğitimli ve deneyimli kadro" },
              { icon: CheckCircle, title: "Şeffaflık", desc: "Net fiyatlar, gizli ücret yok" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-foreground mb-2">{item.title}</h3>
                <p className="text-secondary-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Bizimle Yolculuk Yapmak İster misiniz?
            </h2>
            <p className="text-muted-foreground mb-8">
              Kars{"'"}ta güvenilir ve konforlu ulaşım için hemen bizi arayın.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/iletisim">İletişim Sayfası</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
