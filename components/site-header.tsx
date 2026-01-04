"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useLanguage } from "@/components/lang-provider"

export function SiteHeader() {
  const { lang, toggleLang, t } = useLanguage()

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.jpeg"
            alt={t("brand")}
            width={32}
            height={32}
            className="rounded-md object-cover"
          />
          <span className="font-semibold text-lg">{t("brand")}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4">
          <Link href="/" className="text-sm hover:underline">
            {t("home")}
          </Link>
          <Link href="/admin" className="text-sm hover:underline">
            {t("admin")}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs">HI</span>
            <Switch
              checked={lang === "en"}
              onCheckedChange={toggleLang}
              aria-label={lang === "en" ? "Switch to Hindi" : "Switch to English"}
            />
            <span className="text-xs">EN</span>
          </div>
          <Link href="/e-paper">
            <Button size="sm" variant="outline">
              {t("ePaper")}
            </Button>
          </Link>
          <Link href="/admin">
            <Button size="sm" variant="default">
              {t("adminPanel")}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
