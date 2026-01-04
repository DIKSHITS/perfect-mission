"use client"

import { useLanguage } from "@/components/lang-provider"

export function SiteFooter() {
  const { t } = useLanguage()
  return (
    <footer className="w-full border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} News Portal. {t("copyright")}
        </p>
        <p className="text-xs">{t("footerDemo")}</p>
      </div>
    </footer>
  )
}
