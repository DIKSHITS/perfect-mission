"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export default function SharingPage() {
  const [connected, setConnected] = useState(false)
  const [auto, setAuto] = useState(true)
  const [schedule, setSchedule] = useState("every 2 hours")
  const { toast } = useToast()

  return (
    <div className="p-4 md:p-6 grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Facebook कनेक्शन</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center justify-between">
            <Label>कनेक्टेड</Label>
            <Switch checked={connected} onCheckedChange={setConnected} />
          </div>
          <Button onClick={() => toast({ title: "डेमो", description: "OAuth इंटीग्रेशन नहीं—फ्रंटएंड UI मात्र" })}>
            {connected ? "Disconnect" : "Connect Facebook"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ऑटो शेयरिंग</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center justify-between">
            <Label>ऑटो शेयर सक्षम</Label>
            <Switch checked={auto} onCheckedChange={setAuto} />
          </div>
          <div className="grid gap-1">
            <Label>शेड्यूल</Label>
            <Input value={schedule} onChange={(e) => setSchedule(e.target.value)} />
          </div>
          <Button onClick={() => toast({ title: "सेव", description: "सेटिंग्स सेव (डेमो)" })}>सेटिंग्स सेव</Button>
        </CardContent>
      </Card>
    </div>
  )
}
