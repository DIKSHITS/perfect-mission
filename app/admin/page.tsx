import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function AdminHome() {
  const stats = [
    { label: "कुल रिपोर्टर", value: 24, href: "/admin/reporters" },
    { label: "पेंडिंग भुगतान", value: 8, href: "/admin/payments" },
    { label: "आख़िरी 7 दिन शेयर", value: 132, href: "/admin/sharing" },
    { label: "समाचार अपलोड", value: 0, href: "/admin/news" },
  ]
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-semibold mb-4">डैशबोर्ड</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="hover:shadow">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">{s.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{s.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
