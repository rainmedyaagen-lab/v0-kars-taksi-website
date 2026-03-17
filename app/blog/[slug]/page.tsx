import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Phone } from 'lucide-react'
import { blogPosts, siteConfig } from '@/lib/site-config'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) {
    return { title: 'Yazi Bulunamadi' }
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
  'ani-harabeleri-gezi-rehberi': {
    sections: [
      {
        title: 'Ani Harabeleri Nedir?',
        content: 'Ani Harabeleri, Kars\'in 42 km dogusunda, Turkiye-Ermenistan sinirinda yer alan tarihi bir sehirdir. UNESCO Dunya Mirasi Listesi\'nde yer alan bu antik kent, 10. ve 11. yuzyillarda Bagratli Kralligi\'nin baskenti olarak parlak bir doneme taniklk etmistir. Binlerce yil once 100.000\'den fazla insanin yasadigi bu sehir, "1001 Kilise Sehri" olarak da bilinmektedir.',
      },
      {
        title: 'Nasil Gidilir?',
        content: 'Ani Harabeleri\'ne ulasimin en rahat yolu taksi veya ozel transfer kullanmaktir. Kars merkezden yaklasik 45 dakikalik bir yolculukla harabelere ulasabilirsiniz. Kars Taksi olarak, konforlu araclarimiz ve deneyimli soforlerimizle sizi guvenle Ani\'ye ulastiriyoruz. Yol boyunca bolgenin tarihi ve kulturel onemi hakkinda bilgi alabilirsiniz.',
      },
      {
        title: 'Gorulecek Yerler',
        content: 'Ani\'de mutlaka gormeniz gereken yapilar arasinda Ani Katedrali (Fethiye Camii), Tigran Honents Kilisesi, Menucer Camii, Abughamrents Kilisesi ve tarihi surlar yer almaktadir. Her yapi, Ortacag mimarisinin essiz orneklerini sunmaktadir. Ozellikle gun batimi saatlerinde harabelerin manzarasi buyuleyicidir.',
      },
      {
        title: 'Ziyaret Icin Ipuclari',
        content: 'Ziyaret icin en ideal donem Mayis-Ekim aylari arasindadir. Rahat yuruyus ayakkabilari, sapka ve bol su yaniniea almanizi oneririz. Alan oldukca genis oldugu icin en az 2-3 saat ayirmanizi tavsiye ederiz. Fotograf makinenizi unutmayin - her kose ayri bir kare!',
      },
    ],
  },
  'cildir-golu-kis-turizmi': {
    sections: [
      {
        title: 'Cildir Golu Hakkinda',
        content: 'Cildir Golu, Turkiye\'nin en buyuk ikinci tatli su golu olup Kars\'in Cildir ilcesinde yer almaktadir. 123 km2\'lik yuzolcumuyle etkileyici bir dogal guzellik sunan gol, ozellikle kis aylarinda tamamen donarak essiz bir deneyim sunmaktadir.',
      },
      {
        title: 'Kis Aktiviteleri',
        content: 'Kis aylarinda (Aralik-Mart) gol yuzeyindeki buz kalinligi 40-50 cm\'e ulasir ve guvenli bir sekilde uzerinde yuruyebilirsiniz. En populer aktiviteler arasinda atli kizak turlari, buz uzerinde fotograf cekimi ve Eskimo evleri ziyareti yer almaktadir. Donmus golun uzerinde yapilan atli kizak turu, unutulmaz bir deneyim sunmaktadir.',
      },
      {
        title: 'Ulasim ve Transfer',
        content: 'Cildir Golu, Kars merkezden yaklasik 60 km uzakliktadir. Kis kosullarinda guvenli ulasim icin deneyimli soforlere ihtiyac vardir. Kars Taksi olarak, kis lastikli ve 4x4 araclarimizla sizi guvenle Cildir\'e ulastiriyoruz. Transfer suremiz yaklasik 1 saat 15 dakikadir.',
      },
      {
        title: 'Yerel Lezzetler',
        content: 'Cildir\'i ziyaret ettiginizde mutlaka yerel lezzetleri denemelisiniz. Kars gravyeri, bal kaymak, Cildir alabaligi ve geleneksel Kars mutfagindan cesitli yemekler sizi bekliyor. Gol kenarindaki restoranlarda taze balik keyfi yapabilirsiniz.',
      },
    ],
  },
  'sarikamis-kayak-merkezi': {
    sections: [
      {
        title: 'Sarikamis Kayak Merkezi',
        content: 'Sarikamis, Turkiye\'nin en kaliteli kar yapisina sahip kayak merkezlerinden biridir. 2634 metre yukseklikte yer alan merkez, "Crystal kar" olarak adlandirilan, kayak icin ideal toz kar yapisyla unludur. Aralik\'tan Nisan\'a kadar kayak keyfi yapabilirsiniz.',
      },
      {
        title: 'Pistler ve Tesisler',
        content: 'Merkezde farkli zorluk seviyelerinde toplam 25 km pist bulunmaktadir. Baslangic, orta ve ileri seviye kayakcilar icin uygun pistler mevcuttur. Ayrica snowboard icin ozel alanlar ve cocuklar icin guvenli bolgeler vardir. Teleferik ve telesiyej sistemleri modern ve guvenlidir.',
      },
      {
        title: 'Ulasim Secenekleri',
        content: 'Sarikamis, Kars merkezden 55 km uzakliktadir. Kars Havalimani\'ndan direkt transfer ile yaklasik 1 saat 15 dakikada ulasabilirsiniz. Kars Taksi olarak kayak ekipmanlarina uygun genis bagajli araclarimizla konforlu transfer hizmeti sunuyoruz.',
      },
      {
        title: 'Konaklama ve Oneriler',
        content: 'Sarikamis\'ta kayak merkezine yakin cesitli oteller ve pansiyonlar bulunmaktadir. Erken rezervasyon yapmanizi, ozellikle hafta sonlari ve tatil donemlerinde oneririrz. Kayak kiralama hizmeti merkezdeki dukkanlardan alinabilir.',
      },
    ],
  },
  'kars-kultur-ve-mutfak': {
    sections: [
      {
        title: 'Kars\'in Kulturel Mirasi',
        content: 'Kars, tarih boyunca pek cok medeniyete ev sahipligi yapmis, zengin kulturel mirasa sahip bir sehirdir. Osmanli, Rus ve Cumhuriyet donemlerinden kalma yapilar sehre essiz bir atmosfer katmaktadir. Baltik mimarisi ornekleri, tarihi hanlar ve camiler gorulmeye degerdir.',
      },
      {
        title: 'Meshur Kars Mutfagi',
        content: 'Kars mutfagi, bolgenin sert iklimine uygun, doyurucu ve lezzetli yemekleriyle unludur. Kars kazı (Turk pastirmasi), Kars gravyeri, bal-kaymak, hangel (Kars mantisi), kete ve piti basi denemeniz gereken lezzetler arasindadir.',
      },
      {
        title: 'Kars Gravyeri',
        content: 'Dunya capinda unlu Kars gravyeri, Isvicre\'den gelen ustaların 19. yuzyilda ogrettigi tekniklerle uretilmektedir. Gercek Kars gravyerini tatmak icin yerel ureticileri ziyaret edebilir veya sehir merkezindeki peynir dukkanlarindan satin alabilirsiniz.',
      },
      {
        title: 'Kulturel Etkinlikler',
        content: 'Her yil duzenlenen Kars Kultur ve Sanat Festivali, sehrin en onemli etkinliklerinden biridir. Ayrica kis aylarinda duzenlenen kar festivalleri ve geleneksel etkinlikler, Kars\'in kulturel zenginligini yasama firsati sunmaktadir.',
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
        title: 'Icerik Hazirlaniyor',
        content: 'Bu yazi icin detayli icerik yakinda eklenecektir. Lutfen daha sonra tekrar kontrol edin.',
      },
    ],
  }

  const currentIndex = blogPosts.findIndex(p => p.slug === slug)
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  return (
    <>
      <PageBreadcrumb 
        items={[
          { label: 'Blog', href: '/blog' },
          { label: post.title }
        ]} 
        title={post.title}
        description={post.excerpt}
      />

      <article className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Badge className="bg-primary text-primary-foreground">{post.category}</Badge>
              <span className="flex items-center gap-1 text-muted-foreground text-sm">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground text-sm">
                <User className="w-4 h-4" />
                {post.author}
              </span>
            </div>

            {/* Featured Image Area */}
            <div className="h-64 md:h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">{post.icon}</span>
                </div>
                <p className="text-muted-foreground">Kars Taksi ile Kesfet</p>
              </div>
            </div>

            {/* Content Sections */}
            <div className="prose prose-lg max-w-none">
              {content.sections.map((section, index) => (
                <div key={index} className="mb-10">
                  <h2 className="text-2xl font-bold text-secondary mb-4">{section.title}</h2>
                  <p className="text-foreground/80 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <Card className="my-12 bg-gradient-to-r from-secondary to-secondary/90 border-0">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-secondary-foreground mb-4">
                  Bu Rotayi Kesfetmek Ister Misiniz?
                </h3>
                <p className="text-secondary-foreground/80 mb-6 max-w-2xl mx-auto">
                  Kars Taksi ile guvenli ve konforlu bir yolculuk icin hemen bizi arayin. 
                  Deneyimli soforlerimiz sizi en guzel noktalara ulastiracak.
                </p>
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  asChild
                >
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
                    <Phone className="w-5 h-5 mr-2" />
                    Hemen Ara: {siteConfig.phone}
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Share */}
            <div className="flex items-center gap-4 py-6 border-y border-border">
              <span className="text-muted-foreground font-medium">Paylas:</span>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Paylas
              </Button>
            </div>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8">
              {prevPost ? (
                <Link 
                  href={`/blog/${prevPost.slug}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <div className="text-xs uppercase tracking-wide">Onceki Yazi</div>
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {prevPost.title}
                    </div>
                  </div>
                </Link>
              ) : <div />}
              
              {nextPost ? (
                <Link 
                  href={`/blog/${nextPost.slug}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-right group"
                >
                  <div>
                    <div className="text-xs uppercase tracking-wide">Sonraki Yazi</div>
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {nextPost.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
