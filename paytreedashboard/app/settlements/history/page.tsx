"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SettlementHistoryPage() {
  const settlements = [
    { date: "2024-03-19", merchants: 342, amount: "$2.4M", status: "Completed", txCount: 12450 },
    { date: "2024-03-18", merchants: 328, amount: "$2.1M", status: "Completed", txCount: 11200 },
    { date: "2024-03-17", merchants: 315, amount: "$1.9M", status: "Completed", txCount: 10800 },
    { date: "2024-03-16", merchants: 305, amount: "$1.8M", status: "Completed", txCount: 10200 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settlement History</h1>
          <p className="text-muted-foreground mt-1">View past settlement batches and details</p>
        </div>

        <div className="space-y-4">
          {settlements.map((settlement) => (
            <Card key={settlement.date} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="grid grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{settlement.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{settlement.amount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Merchants</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{settlement.merchants}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Transactions</p>
                    <p className="text-lg font-semibold text-foreground mt-1">{settlement.txCount.toLocaleString()}</p>
                  </div>
                  <div className="flex items-end">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{settlement.status}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
