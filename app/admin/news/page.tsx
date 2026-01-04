"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { useLocalSWR } from "@/hooks/use-local-swr"
import { useLanguage } from "@/components/lang-provider"

type NewsItem = {
  id: string
  title: string
  summary: string
  category?: string
  image?: string
  createdAt: string
}

export default function UploadNewsPage() {
  const { t } = useLanguage()
  const { data: items, set } = useLocalSWR<NewsItem[]>("news.items", [])
  const [title, setTitle] = useState("")
  const [summary, setSummary] = useState("")
  const [category, setCategory] = useState("General")
  const [image, setImage] = useState<string | undefined>(undefined)
  const [status, setStatus] = useState<string | null>(null)

  const onImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result as string)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !summary.trim()) return
    const newItem: NewsItem = {
      id: Math.random().toString(36).slice(2),
      title,
      summary,
      category,
      image,
      createdAt: new Date().toISOString(),
    }
    await set((prev) => [newItem, ...prev]) // persist to localStorage via SWR
    setStatus(t("uploaded"))
    setTitle("")
    setSummary("")
    setCategory("General")
    setImage(undefined)
    setTimeout(() => setStatus(null), 1200)
  }

  const onDelete = async (id: string) => {
    await set((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold">{t("uploadTitle")}</h1>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 max-w-2xl">
        <div className="grid gap-1">
          <label className="text-sm font-medium">{t("formTitle")}</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-md border px-3 py-2 bg-background"
            placeholder={t("formTitle")}
            required
          />
        </div>

        <div className="grid gap-1">
          <label className="text-sm font-medium">{t("formSummary")}</label>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={4}
            className="rounded-md border px-3 py-2 bg-background"
            placeholder={t("formSummary")}
            required
          />
        </div>

        <div className="grid gap-1">
          <label className="text-sm font-medium">{t("formCategory")}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-md border px-3 py-2 bg-background"
          >
            <option>General</option>
            <option>Politics</option>
            <option>Sports</option>
            <option>Technology</option>
            <option>Business</option>
            <option>Entertainment</option>
            <option>Weather</option>
          </select>
        </div>

        <div className="grid gap-1">
          <label className="text-sm font-medium">{t("formImage")}</label>
          <input
            type="file"
            accept="image/*"
            onChange={onImageChange}
            className="rounded-md border px-3 py-2 bg-background"
          />
          {image && (
            <div className="mt-2 text-sm">
              <span className="rounded px-2 py-1 bg-secondary text-secondary-foreground">Preview ready</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="px-4 py-2 rounded-md text-sm bg-primary text-primary-foreground">
            {t("formSubmit")}
          </button>
          {status && <span className="text-sm">{status}</span>}
        </div>
      </form>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Published</h2>
        {items.length === 0 ? (
          <p className="mt-2 text-muted-foreground text-sm">No items</p>
        ) : (
          <ul className="mt-4 grid md:grid-cols-2 gap-4">
            {items.map((n) => (
              <li key={n.id} className="rounded-lg border p-4 bg-card">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs bg-secondary text-secondary-foreground rounded px-2 py-0.5 inline-block">
                      {n.category}
                    </div>
                    <h3 className="font-semibold mt-1 truncate">{n.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-3">{n.summary}</p>
                  </div>
                  <button className="text-sm underline text-primary" onClick={() => onDelete(n.id)} aria-label="Delete">
                    {t("delete")}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
