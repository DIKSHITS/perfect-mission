"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/lang-provider"
import { useLocalSWR } from "@/hooks/use-local-swr" // read user news from localStorage

type NewsItem = {
  id: string | number
  title: string
  summary: string
  image?: string
  category?: string
  createdAt?: string
}

const newsImages = [
  "/images/news-1.jpg",
  "/images/news-2.jpg",
  "/images/news-3.jpg",
  "/images/news-4.jpg",
  "/images/news-5.jpg",
  "/images/news-6.jpg",
  "/images/news-7.jpg",
  "/images/news-8.jpg",
]

const sampleNews = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  title: `ब्रेकिंग न्यूज़ शीर्षक ${i + 1}`,
  summary: "यह केवल डेमो कंटेंट है। यहाँ आपकी खबर का संक्षेप आएगा।",
  image: newsImages[i % newsImages.length],
  category: i % 2 ? "राष्ट्रीय" : "प्रदेश",
}))

export default function HomePage() {
  const { t } = useLanguage()
  const { data: userNews } = useLocalSWR<NewsItem[]>("news.items", []) // local user news

  const cards: NewsItem[] = userNews && userNews.length > 0 ? userNews : (sampleNews as unknown as NewsItem[])

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b bg-card">
          <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-pretty">{t("heroTitle")}</h1>
              <p className="mt-3 text-muted-foreground">{t("heroDesc")}</p>
              <div className="mt-5 flex gap-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center px-4 py-2 rounded-md bg-primary text-primary-foreground"
                >
                  {t("heroAdminCta")}
                </Link>
                <a className="inline-flex items-center px-4 py-2 rounded-md border" href="#latest">
                  {t("heroLatestLink")}
                </a>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <Image alt="Hero news" width={960} height={540} src="/images/hero-news.jpg" />
            </div>
          </div>
        </section>

        <section id="latest" className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="text-xl font-semibold mb-4">{t("latest")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((n, idx) => (
              <Card key={(n as any).id ?? idx} className="overflow-hidden">
                <Image
                  alt={n.title}
                  width={960}
                  height={540}
                  src={n.image || "/placeholder.svg?height=540&width=960&query=breaking%20news%20photo"}
                />
                <CardHeader>
                  <CardTitle className="text-balance">{n.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{n.summary}</p>
                  {n.category && (
                    <div className="mt-3 text-xs text-secondary-foreground bg-secondary inline-block px-2 py-1 rounded">
                      {n.category}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
