"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function OnlinePaymentsPage() {
  const { toast } = useToast()

  return (
    <div className="p-4 md:p-6 grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>QR कोड से भुगतान</CardTitle>
        </CardHeader>
        <CardContent className="grid place-items-center gap-3">
          <Image alt="QR Code" width={240} height={240} src="/placeholder.svg?height=240&width=240" />
          <div className="text-sm text-muted-foreground">स्कैन कर के भुगतान करें</div>
          <Button onClick={() => toast({ title: "डमी", description: "QR मोड डेमो है" })}>भुगतान सत्यापित करें</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>पेमेंट गेटवे (डेमो)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="grid gap-1">
            <Label>कार्ड नंबर</Label>
            <Input placeholder="1234 5678 9012 3456" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1">
              <Label>समाप्ति</Label>
              <Input placeholder="MM/YY" />
            </div>
            <div className="grid gap-1">
              <Label>CVV</Label>
              <Input placeholder="***" />
            </div>
          </div>
          <div className="grid gap-1">
            <Label>राशि (₹)</Label>
            <Input placeholder="1000" />
          </div>
          <Button onClick={() => toast({ title: "डेमो भुगतान", description: "फ्रंटएंड डमी एक्शन" })}>Pay Now</Button>
        </CardContent>
      </Card>
    </div>
  )
}
