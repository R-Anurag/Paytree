"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { SettlementDashboard } from "@/components/settlements/settlement-dashboard"
import { SettlementProcessing } from "@/components/settlements/settlement-processing"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettlementsPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settlements & Payouts</h1>
            <p className="text-muted-foreground mt-1">Manage merchant settlements and payout processing</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="processing">Process Settlements</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <SettlementDashboard />
          </TabsContent>

          <TabsContent value="processing" className="space-y-6">
            <SettlementProcessing />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <SettlementHistory />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

function SettlementHistory() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { date: "2024-03-19", merchants: 342, amount: "$2.4M", status: "Completed" },
          { date: "2024-03-18", merchants: 328, amount: "$2.1M", status: "Completed" },
          { date: "2024-03-17", merchants: 315, amount: "$1.9M", status: "Completed" },
        ].map((settlement) => (
          <div key={settlement.date} className="bg-card border border-border rounded-lg p-4">
            <p className="text-sm text-muted-foreground">{settlement.date}</p>
            <p className="text-2xl font-bold text-foreground mt-2">{settlement.amount}</p>
            <p className="text-xs text-muted-foreground mt-1">{settlement.merchants} merchants</p>
            <div className="mt-3">
              <span className="inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded border border-green-500/30">
                {settlement.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
