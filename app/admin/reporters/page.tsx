"use client"

import { useLocalSWR } from "@/hooks/use-local-swr"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

type Reporter = {
  id: string
  name: string
  phone: string
  region: string
  status: "active" | "inactive"
  joinedAt: string
  referralCode: string
  balance: number
}

const initial: Reporter[] = [
  {
    id: "R001",
    name: "आदित्य वर्मा",
    phone: "9876543210",
    region: "लखनऊ",
    status: "active",
    joinedAt: "2024-08-01",
    referralCode: "R001AV",
    balance: 1200,
  },
  {
    id: "R002",
    name: "नेहा सिंह",
    phone: "9123456780",
    region: "कानपुर",
    status: "inactive",
    joinedAt: "2024-09-12",
    referralCode: "R002NS",
    balance: 0,
  },
]

export default function ReportersPage() {
  const { data, set } = useLocalSWR<Reporter[]>("reporters", initial)
  const { toast } = useToast()
  const [q, setQ] = useState("")
  const filtered = data.filter((r) => r.name.includes(q) || r.region.includes(q) || r.id.includes(q))

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Partial<Reporter>>({ status: "active" })

  const addReporter = async () => {
    if (!form.name || !form.phone || !form.region) return
    const id = `R${String(data.length + 1).padStart(3, "0")}`
    const referralCode = `${id}${(form.name || "X").replace(/\s+/g, "").slice(0, 2).toUpperCase()}`
    await set((curr) => [
      ...curr,
      {
        id,
        name: form.name!,
        phone: form.phone!,
        region: form.region!,
        status: (form.status as Reporter["status"]) ?? "active",
        joinedAt: new Date().toISOString().slice(0, 10),
        referralCode,
        balance: 0,
      },
    ])
    setOpen(false)
    setForm({ status: "active" })
    toast({ title: "रिपोर्टर जोड़ा गया", description: `${form.name} (${id})` })
  }

  const toggleStatus = async (id: string) => {
    await set((curr) =>
      curr.map((r) => (r.id === id ? { ...r, status: r.status === "active" ? "inactive" : "active" } : r)),
    )
  }

  const removeReporter = async (id: string) => {
    await set((curr) => curr.filter((r) => r.id !== id))
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h1 className="text-xl font-semibold">रिपोर्टर मैनेजमेंट</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">नया रिपोर्टर</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>नया रिपोर्टर जोड़ें</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3">
              <div className="grid gap-1">
                <Label>नाम</Label>
                <Input value={form.name || ""} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="grid gap-1">
                <Label>फोन</Label>
                <Input value={form.phone || ""} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="grid gap-1">
                <Label>क्षेत्र</Label>
                <Input value={form.region || ""} onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))} />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={addReporter}>सेव</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-3">
        <Input placeholder="खोजें: नाम / क्षेत्र / ID" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>नाम</TableHead>
              <TableHead>फोन</TableHead>
              <TableHead>क्षेत्र</TableHead>
              <TableHead>स्टेटस</TableHead>
              <TableHead>रेफरल</TableHead>
              <TableHead className="text-right">क्रियाएँ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono">{r.id}</TableCell>
                <TableCell>{r.name}</TableCell>
                <TableCell>{r.phone}</TableCell>
                <TableCell>{r.region}</TableCell>
                <TableCell>
                  <Badge variant={r.status === "active" ? "default" : "secondary"}>
                    {r.status === "active" ? "सक्रिय" : "निष्क्रिय"}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono">{r.referralCode}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => toggleStatus(r.id)}>
                    टॉगल
                  </Button>
                  <Button size="sm" asChild>
                    <a href="/admin/tools/id-card" target="_blank" rel="noreferrer">
                      ID
                    </a>
                  </Button>
                  <Button size="sm" asChild variant="secondary">
                    <a href="/admin/tools/joining-letter" target="_blank" rel="noreferrer">
                      Letter
                    </a>
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => removeReporter(r.id)}>
                    हटाएं
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
