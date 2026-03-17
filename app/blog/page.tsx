import { Metadata } from 'next'
import Link from 'next/link'
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'
import { blogPosts } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Blog | Kars Gezi Rehberi ve Taksi Haberleri',
  description: 'Kars\'ın tarihi ve turistik yerleri hakkında bilgiler, gezi rehberleri, seyahat ipuçları ve taksi hizmetleri hakkında güncel haberler.',
}

export default function BlogPage() {
  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  return (
    <>
      <PageBreadcrumb 
        items={[{ label: 'Blog' }]} 
        title="Blog"
        description="Kars hakkında gezi rehberleri, seyahat ipuçları ve güncel haberler"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Featured Post */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-secondary mb-8">One Cikan Yazi</h2>
            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl text-primary">{featuredPost.icon}</span>
                      </div>
                      <Badge className="bg-primary text-primary-foreground">{featuredPost.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-secondary mb-4 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        {featuredPost.author}
                      </div>
                      <span className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                        Devamini Oku <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </div>

          {/* Other Posts Grid */}
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-8">Tum Yazilar</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card className="group h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-3xl">{post.icon}</span>
                      </div>
                      <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                        {post.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 text-muted-foreground text-xs mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-secondary mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </span>
                        <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          Oku <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mt-20 bg-secondary rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-secondary-foreground mb-4">
              Yeni Yazilardan Haberdar Olun
            </h3>
            <p className="text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
              Kars hakkinda en guncel gezi rehberleri, kampanyalar ve ozel firsatlardan ilk siz haberdar olun.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="E-posta adresiniz" 
                className="flex-1 px-4 py-3 rounded-lg bg-secondary-foreground/10 border border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Abone Ol
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
