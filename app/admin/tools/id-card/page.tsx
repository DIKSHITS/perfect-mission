"use client"

import { useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export default function IDCardTool() {
  const ref = useRef<HTMLDivElement>(null)
  const { toast } = useToast()
  const [form, setForm] = useState({
    name: "आदित्य वर्मा",
    role: "रिपोर्टर",
    org: "News Portal",
    id: "R001",
    validTill: "2026-12-31",
    photo: "/placeholder.svg?height=240&width=240",
  })

  const downloadPNG = async () => {
    const node = ref.current
    if (!node) return
    const htmlToImage = await import("html-to-image")
    const dataUrl = await htmlToImage.toPng(node, { pixelRatio: 2, cacheBust: true })
    const link = document.createElement("a")
    link.download = `${form.id}-id-card.png`
    link.href = dataUrl
    link.click()
    toast({ title: "डाउनलोड शुरू", description: "ID कार्ड PNG सेव हो रहा है" })
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-xl font-semibold mb-4">आटोमेटिक ID कार्ड</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="grid gap-3">
          <div className="grid gap-1">
            <Label>नाम</Label>
            <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>भूमिका</Label>
            <Input value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>संस्था</Label>
            <Input value={form.org} onChange={(e) => setForm((f) => ({ ...f, org: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>ID</Label>
            <Input value={form.id} onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>वैधता</Label>
            <Input
              type="date"
              value={form.validTill}
              onChange={(e) => setForm((f) => ({ ...f, validTill: e.target.value }))}
            />
          </div>
          <Button className="mt-2" onClick={downloadPNG}>
            PNG डाउनलोड
          </Button>
        </div>

        <div className="flex items-center justify-center">
          <div
            ref={ref}
            className="w-[340px] h-[210px] border rounded-lg overflow-hidden shadow grid grid-cols-[100px_1fr]"
          >
            <div className="bg-primary text-primary-foreground p-2 flex flex-col items-center justify-center">
              <div className="text-xs font-bold">PRESS</div>
              <Image
                alt="Profile"
                width={80}
                height={80}
                className="rounded mt-2"
                src={form.photo || "/placeholder.svg"}
              />
            </div>
            <div className="p-3 grid content-between">
              <div>
                <div className="text-sm text-muted-foreground">{form.org}</div>
                <div className="text-lg font-semibold leading-tight">{form.name}</div>
                <div className="text-xs">{form.role}</div>
              </div>
              <div className="text-xs flex items-center justify-between">
                <span className="font-mono">ID: {form.id}</span>
                <span>Valid: {form.validTill}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
