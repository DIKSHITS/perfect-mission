"use client"

import { useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function JoiningLetterTool() {
  const areaRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()
  const [form, setForm] = useState({
    name: "आदित्य वर्मा",
    role: "रिपोर्टर",
    date: new Date().toISOString().slice(0, 10),
    salary: "₹20,000",
    org: "News Portal",
    address: "लखनऊ, उत्तर प्रदेश",
  })

  const printLetter = () => {
    window.print()
    toast({ title: "प्रिंट/पीडीएफ", description: "ब्राउज़र डायलॉग खुलेगा" })
  }

  const downloadPNG = async () => {
    const node = areaRef.current
    if (!node) return
    const htmlToImage = await import("html-to-image")
    const dataUrl = await htmlToImage.toPng(node, { pixelRatio: 2, cacheBust: true })
    const link = document.createElement("a")
    link.download = `${form.name}-joining-letter.png`
    link.href = dataUrl
    link.click()
    toast({ title: "डाउनलोड शुरू", description: "ज्वाइनिंग लेटर PNG सेव हो रहा है" })
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-xl font-semibold mb-4">आटोमेटिक ज्वाइनिंग लेटर</h1>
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
            <Label>तारीख</Label>
            <Input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>मानदेय</Label>
            <Input value={form.salary} onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>संस्था</Label>
            <Input value={form.org} onChange={(e) => setForm((f) => ({ ...f, org: e.target.value }))} />
          </div>
          <div className="grid gap-1">
            <Label>पता</Label>
            <Textarea value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
          </div>
          <div className="flex gap-2">
            <Button onClick={printLetter}>प्रिंट / PDF</Button>
            <Button variant="secondary" onClick={downloadPNG}>
              PNG डाउनलोड
            </Button>
          </div>
        </div>

        <div className="print:w-full">
          <div ref={areaRef} className="prose max-w-none bg-card border rounded-md p-6">
            <h2 className="m-0">{form.org}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{form.address}</p>
            <hr className="my-4" />
            <h3 className="m-0">ज्वाइनिंग लेटर</h3>
            <p>दिनांक: {form.date}</p>
            <p>प्रिय {form.name},</p>
            <p>
              आपको {form.org} में {form.role} पद पर नियुक्त किया जाता है। आपका मासिक मानदेय {form.salary} रहेगा। कृपया 7 दिनों के
              भीतर ज्वाइन करें।
            </p>
            <p>
              शुभकामनाएँ,
              <br />
              मानव संसाधन विभाग
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
