"use client"

import { useEffect, useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReferralsPage() {
  const { toast } = useToast()
  const [code, setCode] = useState("R001AV")
  const [origin, setOrigin] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin)
  }, [])

  const link = useMemo(() => `${origin}/join?ref=${encodeURIComponent(code)}`, [origin, code])

  const copy = async () => {
    await navigator.clipboard.writeText(link)
    toast({ title: "लिंक कॉपी", description: "रेफरल लिंक कॉपी हो गया" })
  }

  return (
    <div className="p-4 md:p-6 grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>रेफरल लिंक बनाएँ</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="grid gap-1">
            <Label>रेफरल कोड</Label>
            <Input value={code} onChange={(e) => setCode(e.target.value)} />
          </div>
          <div className="grid gap-1">
            <Label>लिंक</Label>
            <Input value={link} readOnly />
          </div>
          <div className="flex gap-2">
            <Button onClick={copy}>कॉपी</Button>
            <Button variant="secondary" asChild>
              <a href={link} target="_blank" rel="noreferrer">
                ओपन
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>रेफरल प्रदर्शन (डेमो)</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 text-sm text-muted-foreground">
            <li>R001AV से 5 जॉइन</li>
            <li>R010PK से 2 जॉइन</li>
            <li>R021RK से 1 जॉइन</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
