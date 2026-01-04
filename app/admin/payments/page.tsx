"use client"

import { useLocalSWR } from "@/hooks/use-local-swr"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Payout = {
  id: string
  reporter: string
  amount: number
  status: "pending" | "paid"
  period: string
}

const initial: Payout[] = [
  { id: "P001", reporter: "आदित्य वर्मा", amount: 1200, status: "pending", period: "Sep 2025" },
  { id: "P002", reporter: "नेहा सिंह", amount: 900, status: "paid", period: "Aug 2025" },
]

export default function PaymentsPage() {
  const { data, set } = useLocalSWR<Payout[]>("payouts", initial)

  const toggle = async (id: string) => {
    await set((curr) => curr.map((p) => (p.id === id ? { ...p, status: p.status === "paid" ? "pending" : "paid" } : p)))
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-xl font-semibold mb-4">रिपोर्टर भुगतान</h1>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>रिपोर्टर</TableHead>
              <TableHead>अवधि</TableHead>
              <TableHead>राशि</TableHead>
              <TableHead>स्टेटस</TableHead>
              <TableHead className="text-right">क्रिया</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono">{p.id}</TableCell>
                <TableCell>{p.reporter}</TableCell>
                <TableCell>{p.period}</TableCell>
                <TableCell>₹{p.amount}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "paid" ? "default" : "secondary"}>
                    {p.status === "paid" ? "Paid" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" onClick={() => toggle(p.id)}>
                    Toggle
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
