import type { Metadata } from "next"
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { siteConfig } from "@/lib/site-config"
import { ContactForm } from "./contact-form"

export const metadata: Metadata = {
  title: "İletişim",
  description: "Kars Taksi ile iletişime geçin. 7/24 telefon, WhatsApp veya iletişim formumuz aracılığıyla bize ulaşabilirsiniz. Adres: Kars Merkez",
}

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <PageBreadcrumb items={[{ label: "İletişim" }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
              Bize Ulaşın
            </h1>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed">
              7/24 taksi ve transfer hizmetimiz için telefonla arayabilir, WhatsApp üzerinden 
              mesaj gönderebilir veya iletişim formumuzu doldurabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Telefon</h3>
                <a 
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-primary hover:underline font-medium"
                >
                  {siteConfig.phone}
                </a>
                <p className="text-sm text-muted-foreground mt-2">7/24 arayabilirsiniz</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-0">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                <a 
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Merhaba, taksi hizmeti almak istiyorum.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline font-medium"
                >
                  Mesaj Gönder
                </a>
                <p className="text-sm text-muted-foreground mt-2">Hızlı yanıt alın</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-0">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">E-posta</h3>
                <a 
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary hover:underline font-medium"
                >
                  {siteConfig.email}
                </a>
                <p className="text-sm text-muted-foreground mt-2">Kurumsal iletişim</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-0">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Çalışma Saatleri</h3>
                <p className="text-primary font-medium">{siteConfig.workingHours}</p>
                <p className="text-sm text-muted-foreground mt-2">Yılın her günü</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
                İletişim Formu
              </h2>
              <p className="text-muted-foreground mb-8">
                Formu doldurun, en kısa sürede size dönüş yapalım. Acil durumlar için 
                lütfen doğrudan arayın.
              </p>
              <ContactForm />
            </div>

            {/* Info & Map */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
                İletişim Bilgileri
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Adres</h3>
                    <p className="text-muted-foreground">{siteConfig.address}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Telefon</h3>
                    <a 
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">E-posta</h3>
                    <a 
                      href={`mailto:${siteConfig.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Service Regions */}
              <Card className="bg-muted border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Hizmet Bölgelerimiz</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <span>• Kars Merkez</span>
                    <span>• Sarıkamış</span>
                    <span>• Ani Harabeleri</span>
                    <span>• Çıldır Gölü</span>
                    <span>• Kars Havalimanı</span>
                    <span>• Kars Otogarı</span>
                    <span>• Erzurum</span>
                    <span>• Ardahan</span>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <div className="mt-6 aspect-video bg-secondary rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-3" />
                  <p className="text-secondary-foreground font-medium">Kars Merkez</p>
                  <p className="text-secondary-foreground/70 text-sm">Yusufpaşa Mahallesi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              Hemen Taksi Çağırın
            </h2>
            <p className="text-secondary-foreground/80 mb-8">
              En hızlı ulaşım için doğrudan arayın veya WhatsApp{"'"}tan yazın.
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
    </>
  )
}
