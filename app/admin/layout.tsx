import type { ReactNode } from "react"
import Link from "next/link"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh grid md:grid-cols-[240px_1fr]">
      <aside className="border-r bg-sidebar">
        <div className="p-4 font-semibold">एडमिन पैनल</div>
        <nav className="px-3 pb-4 flex flex-col gap-1 text-sm">
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin">
            डैशबोर्ड
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/reporters">
            रिपोर्टर मैनेजमेंट
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/payments">
            रिपोर्टर भुगतान
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/payments/online">
            ऑनलाइन भुगतान
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/referrals">
            रेफरल सिस्टम
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/tools/id-card">
            ID कार्ड बनाएं
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/tools/joining-letter">
            ज्वाइनिंग लेटर
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/sharing">
            फेसबुक ऑटो शेयर
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/admin/news">
            समाचार अपलोड
          </Link>
          <Link className="py-2 px-2 rounded hover:bg-sidebar-accent" href="/">
            ↩ होम
          </Link>
        </nav>
      </aside>
      <main className="min-h-dvh">{children}</main>
    </div>
  )
}
