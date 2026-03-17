import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Phone, ChevronRight } from 'lucide-react'
import { blogPosts, siteConfig, services } from '@/lib/site-config'

type Props = {
  params: Promise<{ slug: string }>
}

// Blog post images mapping
const blogImages: Record<string, string> = {
  'kars-havalimanindan-sehir-merkezine-ulasim': '/images/destinations/kars-airport.jpg',
  'ani-harabeleri-nasil-gidilir': '/images/destinations/ani-ruins.jpg',
  'cildir-golu-ulasim-rehberi': '/images/destinations/cildir-lake.jpg',
  'sarikamis-kayak-merkezi-transfer-rehberi': '/images/destinations/sarikamis-ski.jpg',
  'kars-7-24-taksi-bulmanin-yollari': '/images/blog/kars-winter.jpg',
  'kars-gezilecek-yerler-ulasim': '/images/blog/kars-travel.jpg',
  'guvenilir-taksi-secimi': '/images/destinations/kars-city.jpg',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) {
    return { title: 'Yazı Bulunamadı' }
  }
  
  return {
    title: `${post.title} | Kars Taksi Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

const blogContent: Record<string, { sections: { title: string; content: string }[] }> = {
  'kars-havalimanindan-sehir-merkezine-ulasim': {
    sections: [
      {
        title: 'Kars Harakani Havalimanı',
        content: 'Kars Harakani Havalimanı, şehir merkezine yaklaşık 6 km uzaklıkta yer almaktadır. Modern yapısı ve artan uçuş trafiği ile Doğu Anadolu\'nun önemli hava limanlarından biri haline gelmiştir. İstanbul, Ankara ve diğer büyük şehirlerden düzenli seferler yapılmaktadır.',
      },
      {
        title: 'Havalimanından Şehre Nasıl Gidilir?',
        content: 'Havalimanından şehir merkezine ulaşım için en konforlu ve güvenilir seçenek özel taksi transferidir. Kars Taksi olarak uçuşunuzu takip ediyor, sizi isminizin yazılı olduğu tabela ile karşılıyor ve bagajlarınızla ilgileniyoruz. Sabit fiyat garantisi ile sürpriz ücret yok.',
      },
      {
        title: 'Transfer Ücreti ve Süre',
        content: 'Havalimanından şehir merkezine transfer yaklaşık 15-20 dakika sürmektedir. Sabit fiyatlı transfer hizmetimiz sayesinde, yola çıkmadan önce ücreti bilirsiniz. Rötar durumunda ek ücret almadan bekliyoruz. Gece gündüz 7/24 hizmet veriyoruz.',
      },
      {
        title: 'Neden Kars Taksi?',
        content: 'Deneyimli ve güler yüzlü sürücülerimiz, temiz ve bakımlı araçlarımız ile konforlu bir yolculuk garantisi sunuyoruz. Havalimanı transferi için önceden rezervasyon yapmanızı öneririz. WhatsApp veya telefon ile kolayca rezervasyon yapabilirsiniz.',
      },
    ],
  },
  'ani-harabeleri-nasil-gidilir': {
    sections: [
      {
        title: 'Ani Harabeleri Nedir?',
        content: 'Ani Harabeleri, Kars\'ın 42 km doğusunda, Türkiye-Ermenistan sınırında yer alan tarihi bir şehirdir. UNESCO Dünya Mirası Listesi\'nde yer alan bu antik kent, 10. ve 11. yüzyıllarda Bagratli Krallığı\'nın başkenti olarak parlak bir döneme tanıklık etmiştir. Binlerce yıl önce 100.000\'den fazla insanın yaşadığı bu şehir, "1001 Kilise Şehri" olarak da bilinmektedir.',
      },
      {
        title: 'Nasıl Gidilir?',
        content: 'Ani Harabeleri\'ne ulaşımın en rahat yolu taksi veya özel transfer kullanmaktır. Kars merkezden yaklaşık 45 dakikalık bir yolculukla harabelere ulaşabilirsiniz. Kars Taksi olarak, konforlu araçlarımız ve deneyimli şoförlerimizle sizi güvenle Ani\'ye ulaştırıyoruz. Yol boyunca bölgenin tarihi ve kültürel önemi hakkında bilgi alabilirsiniz.',
      },
      {
        title: 'Görülecek Yerler',
        content: 'Ani\'de mutlaka görmeniz gereken yapılar arasında Ani Katedrali (Fethiye Camii), Tigran Honents Kilisesi, Menüçer Camii, Abughamrents Kilisesi ve tarihi surlar yer almaktadır. Her yapı, Ortaçağ mimarisinin eşsiz örneklerini sunmaktadır. Özellikle gün batımı saatlerinde harabelerin manzarası büyüleyicidir.',
      },
      {
        title: 'Ziyaret İçin İpuçları',
        content: 'Ziyaret için en ideal dönem Mayıs-Ekim ayları arasıdır. Rahat yürüyüş ayakkabıları, şapka ve bol su yanınıza almanızı öneririz. Alan oldukça geniş olduğu için en az 2-3 saat ayırmanızı tavsiye ederiz. Fotoğraf makinenizi unutmayın - her köşe ayrı bir kare!',
      },
    ],
  },
  'cildir-golu-ulasim-rehberi': {
    sections: [
      {
        title: 'Çıldır Gölü Hakkında',
        content: 'Çıldır Gölü, Türkiye\'nin en büyük ikinci tatlı su gölü olup Kars\'ın Çıldır ilçesinde yer almaktadır. 123 km²\'lik yüzölçümüyle etkileyici bir doğal güzellik sunan göl, özellikle kış aylarında tamamen donarak eşsiz bir deneyim sunmaktadır.',
      },
      {
        title: 'Kış Aktiviteleri',
        content: 'Kış aylarında (Aralık-Mart) göl yüzeyindeki buz kalınlığı 40-50 cm\'e ulaşır ve güvenli bir şekilde üzerinde yürüyebilirsiniz. En popüler aktiviteler arasında atlı kızak turları, buz üzerinde fotoğraf çekimi ve Eskimo evleri ziyareti yer almaktadır. Donmuş gölün üzerinde yapılan atlı kızak turu, unutulmaz bir deneyim sunmaktadır.',
      },
      {
        title: 'Ulaşım ve Transfer',
        content: 'Çıldır Gölü, Kars merkezden yaklaşık 60 km uzaklıktadır. Kış koşullarında güvenli ulaşım için deneyimli şoförlere ihtiyaç vardır. Kars Taksi olarak, kış lastikli ve 4x4 araçlarımızla sizi güvenle Çıldır\'a ulaştırıyoruz. Transfer süremiz yaklaşık 1 saat 15 dakikadır.',
      },
      {
        title: 'Yerel Lezzetler',
        content: 'Çıldır\'ı ziyaret ettiğinizde mutlaka yerel lezzetleri denemelisiniz. Kars gravyeri, bal kaymak, Çıldır alabalığı ve geleneksel Kars mutfağından çeşitli yemekler sizi bekliyor. Göl kenarındaki restoranlarda taze balık keyfi yapabilirsiniz.',
      },
    ],
  },
  'sarikamis-kayak-merkezi-transfer-rehberi': {
    sections: [
      {
        title: 'Sarıkamış Kayak Merkezi',
        content: 'Sarıkamış, Türkiye\'nin en kaliteli kar yapısına sahip kayak merkezlerinden biridir. 2634 metre yükseklikte yer alan merkez, "Crystal kar" olarak adlandırılan, kayak için ideal toz kar yapısıyla ünlüdür. Aralık\'tan Nisan\'a kadar kayak keyfi yapabilirsiniz.',
      },
      {
        title: 'Pistler ve Tesisler',
        content: 'Merkezde farklı zorluk seviyelerinde toplam 25 km pist bulunmaktadır. Başlangıç, orta ve ileri seviye kayakçılar için uygun pistler mevcuttur. Ayrıca snowboard için özel alanlar ve çocuklar için güvenli bölgeler vardır. Teleferik ve telesiyej sistemleri modern ve güvenlidir.',
      },
      {
        title: 'Ulaşım Seçenekleri',
        content: 'Sarıkamış, Kars merkezden 55 km uzaklıktadır. Kars Havalimanı\'ndan direkt transfer ile yaklaşık 1 saat 15 dakikada ulaşabilirsiniz. Kars Taksi olarak kayak ekipmanlarına uygun geniş bagajlı araçlarımızla konforlu transfer hizmeti sunuyoruz.',
      },
      {
        title: 'Konaklama ve Öneriler',
        content: 'Sarıkamış\'ta kayak merkezine yakın çeşitli oteller ve pansiyonlar bulunmaktadır. Erken rezervasyon yapmanızı, özellikle hafta sonları ve tatil dönemlerinde öneririz. Kayak kiralama hizmeti merkezdeki dükkanlardan alınabilir.',
      },
    ],
  },
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) {
    notFound()
  }

  const content = blogContent[slug] || {
    sections: [
      {
        title: 'İçerik Hazırlanıyor',
        content: 'Bu yazı için detaylı içerik yakında eklenecektir. Lütfen daha sonra tekrar kontrol edin veya hizmetlerimiz hakkında bilgi almak için bizi arayın.',
      },
    ],
  }

  const currentIndex = blogPosts.findIndex(p => p.slug === slug)
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null
  const relatedPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <>
      {/* Hero with Featured Image */}
      <section className="relative bg-secondary">
        <div className="container mx-auto px-4 py-6 lg:py-8">
          <PageBreadcrumb 
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title }
            ]} 
          />
        </div>
        
        {/* Featured Image */}
        <div className="relative h-64 md:h-80 lg:h-96">
          <Image
            src={blogImages[slug] || '/images/blog/kars-travel.jpg'}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />
          
          <div className="absolute inset-x-0 bottom-0 container mx-auto px-4 pb-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge className="bg-primary text-primary-foreground font-semibold">{post.category}</Badge>
                <span className="flex items-center gap-1.5 text-secondary-foreground/80 text-sm">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5 text-secondary-foreground/80 text-sm">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground leading-tight">
                {post.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <article className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Excerpt */}
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed border-l-4 border-primary pl-4">
                {post.excerpt}
              </p>

              {/* Content Sections */}
              <div className="space-y-10">
                {content.sections.map((section, index) => (
                  <div key={index}>
                    <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-4">{section.title}</h2>
                    <p className="text-foreground/80 leading-relaxed">{section.content}</p>
                  </div>
                ))}
              </div>

              {/* CTA Section */}
              <Card className="my-12 bg-gradient-to-r from-secondary to-secondary/95 border-0 overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="text-xl lg:text-2xl font-bold text-secondary-foreground mb-3">
                    Bu Rotayı Keşfetmek İster Misiniz?
                  </h3>
                  <p className="text-secondary-foreground/80 mb-6">
                    Kars Taksi ile güvenli ve konforlu bir yolculuk için hemen bizi arayın. 
                    Deneyimli şoförlerimiz sizi en güzel noktalara ulaştıracak.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      size="lg" 
                      className="font-semibold"
                      asChild
                    >
                      <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
                        <Phone className="w-5 h-5 mr-2" />
                        {siteConfig.phone}
                      </a>
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                      asChild
                    >
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp ile Yaz
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Share & Author */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-y border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Yazar</p>
                    <p className="font-semibold text-foreground">{post.author}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Paylaş
                </Button>
              </div>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8">
                {prevPost ? (
                  <Link 
                    href={`/blog/${prevPost.slug}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group flex-1"
                  >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wide mb-0.5">Önceki Yazı</div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {prevPost.title}
                      </div>
                    </div>
                  </Link>
                ) : <div className="flex-1" />}
                
                {nextPost ? (
                  <Link 
                    href={`/blog/${nextPost.slug}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-right group flex-1 justify-end"
                  >
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wide mb-0.5">Sonraki Yazı</div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {nextPost.title}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                ) : <div className="flex-1" />}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick Contact */}
                <Card className="border-border/60">
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground mb-4">Hemen Ulaşın</h3>
                    <div className="space-y-3">
                      <a 
                        href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Telefon</p>
                          <p className="font-semibold text-foreground">{siteConfig.phone}</p>
                        </div>
                      </a>
                      <a 
                        href={`https://wa.me/${siteConfig.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-[#25D366]/5 rounded-lg hover:bg-[#25D366]/10 transition-colors"
                      >
                        <div className="w-10 h-10 bg-[#25D366] rounded-lg flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">WhatsApp</p>
                          <p className="font-semibold text-foreground">Mesaj Gönder</p>
                        </div>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Related Services */}
                <Card className="border-border/60">
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground mb-4">İlgili Hizmetler</h3>
                    <div className="space-y-2">
                      {services.slice(0, 4).map((service) => (
                        <Link 
                          key={service.slug}
                          href={`/hizmetlerimiz/${service.slug}`}
                          className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                          <span className="line-clamp-1">{service.title}</span>
                        </Link>
                      ))}
                    </div>
                    <Link 
                      href="/hizmetlerimiz"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-4 hover:underline"
                    >
                      Tüm Hizmetler
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>

                {/* Related Posts */}
                <Card className="border-border/60">
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground mb-4">Diğer Yazılar</h3>
                    <div className="space-y-4">
                      {relatedPosts.map((relatedPost) => (
                        <Link 
                          key={relatedPost.slug}
                          href={`/blog/${relatedPost.slug}`}
                          className="group block"
                        >
                          <div className="flex gap-3">
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                              <Image
                                src={blogImages[relatedPost.slug] || '/images/blog/kars-winter.jpg'}
                                alt={relatedPost.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                                {relatedPost.title}
                              </h4>
                              <p className="text-xs text-muted-foreground">{relatedPost.readTime}</p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
