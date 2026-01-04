"use client"

import React from "react"

type Lang = "hi" | "en"

type Dict = Record<string, { hi: string; en: string }>

const DICT: Dict = {
  brand: { hi: "परफेक्ट मिशन", en: "PERFECT MISSION" },
  home: { hi: "होम", en: "Home" },
  admin: { hi: "एडमिन", en: "Admin" },
  adminPanel: { hi: "एडमिन पैनल", en: "Admin Panel" },
  ePaper: { hi: "ई-पेपर", en: "E‑paper" },
  heroTitle: {
    hi: "आपका न्यूज़ पोर्टल — तेज़, विश्वसनीय, पेशेवर",
    en: "Your News Portal — Fast, Reliable, Professional",
  },
  heroDesc: {
    hi: "ऑटोमैटिक ID कार्ड, ज्वाइनिंग लेटर, ऑनलाइन भुगतान, रिपोर्टर मैनेजमेंट और फेसबुक ऑटो शेयरिंग — सब कुछ एक जगह।",
    en: "Automatic ID cards, joining letters, online payments, reporter management, and Facebook auto-sharing — all in one place.",
  },
  heroAdminCta: { hi: "एडमिन शुरू करें", en: "Open Admin" },
  heroLatestLink: { hi: "ताज़ा खबरें", en: "Latest News" },
  latest: { hi: "ताज़ा खबरें", en: "Latest News" },
  footerDemo: {
    hi: "फ्रंटएंड डेमो: ID कार्ड, ज्वाइनिंग लेटर, पेमेंट, रिपोर्टर मैनेजमेंट, रेफरल, फेसबुक शेयरिंग",
    en: "Frontend demo: ID cards, joining letters, payments, reporter management, referrals, Facebook sharing",
  },
  copyright: {
    hi: "सर्वाधिकार सुरक्षित.",
    en: "All rights reserved.",
  },
  uploadTitle: { hi: "समाचार अपलोड", en: "Upload News" },
  formTitle: { hi: "शीर्षक", en: "Title" },
  formSummary: { hi: "संक्षेप", en: "Summary" },
  formCategory: { hi: "श्रेणी", en: "Category" },
  formImage: { hi: "फोटो", en: "Image" },
  formSubmit: { hi: "प्रकाशित करें", en: "Publish" },
  uploaded: { hi: "सफलतापूर्वक जोड़ा गया", en: "Added successfully" },
  delete: { hi: "हटाएँ", en: "Delete" },
}

type LanguageContextType = {
  lang: Lang
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: (key: keyof typeof DICT) => string
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("hi")

  React.useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null
    if (saved === "hi" || saved === "en") {
      setLangState(saved)
    }
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem("lang", l)
    } catch {}
  }

  const toggleLang = () => setLang(lang === "hi" ? "en" : "hi")

  const t = (key: keyof typeof DICT) => {
    const entry = DICT[key]
    return entry ? entry[lang] : ""
  }

  const value = React.useMemo(() => ({ lang, setLang, toggleLang, t }), [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
