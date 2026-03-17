import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, ArrowRight, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { blogPosts, services } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Blog | Kars Ulaşım ve Gezi Rehberi',
  description: 'Kars ulaşım rehberleri, turistik nokta önerileri ve pratik seyahat ipuçları. Ani, Çıldır, Sarıkamış ve daha fazlası.',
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

export default function BlogPage() {
  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  return (
    <>
      <section className="bg-secondary py-10 lg:py-14">
        <div className="container mx-auto px-4">
          <PageBreadcrumb 
            items={[{ label: "Blog" }]} 
          />
          <div className="max-w-2xl">
            <h1 className="text-3xl lg:text-4xl font-bold text-secondary-foreground mb-3 tracking-tight">
              Kars Ulaşım ve Gezi Rehberi
            </h1>
            <p className="text-lg text-secondary-foreground/70">
              Kars ve çevresine seyahat edenler için pratik bilgiler, ulaşım rehberleri ve yerel öneriler.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Featured Post */}
          <div className="mb-12">
            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-border/60">
                <div className="grid lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden">
                    <Image
                      src={blogImages[featuredPost.slug] || '/images/blog/kars-travel.jpg'}
                      alt={featuredPost.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent lg:bg-gradient-to-t" />
                  </div>
                  <CardContent className="p-6 lg:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                        {featuredPost.category}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">Öne Çıkan</span>
                    </div>
                    <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-5 line-clamp-3 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{featuredPost.date}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredPost.readTime}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        Yazıyı Oku
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </div>

          {/* Other Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden border-border/60">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={blogImages[post.slug] || '/images/blog/kars-winter.jpg'}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-bold text-white bg-primary/90 px-2.5 py-1 rounded-full">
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

      {/* Services CTA */}
      <section className="py-14 lg:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-3">
              Kars{"'"}a Mı Geliyorsunuz?
            </h2>
            <p className="text-muted-foreground mb-6">
              Havalimanı transferinden turistik gezi ulaşımına kadar tüm ihtiyaçlarınız için buradayız.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {services.slice(0, 4).map((service) => (
                <Link 
                  key={service.slug}
                  href={`/hizmetlerimiz/${service.slug}`}
                  className="inline-flex items-center gap-1 bg-card border border-border/60 px-4 py-2 rounded-full text-sm font-medium hover:border-primary/30 hover:bg-primary/5 transition-colors"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-primary" />
                  {service.title}
                </Link>
              ))}
            </div>
            <Button asChild size="lg">
              <Link href="/hizmetlerimiz">
                Tüm Hizmetlerimiz
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
