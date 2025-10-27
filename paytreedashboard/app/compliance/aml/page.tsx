"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AMLMonitoringPage() {
  const alerts = [
    { id: "AML-001", merchant: "TechStore Inc", type: "High Transaction Volume", risk: "Medium", date: "2024-03-19" },
    { id: "AML-002", merchant: "Digital Services", type: "Unusual Pattern", risk: "High", date: "2024-03-18" },
    {
      id: "AML-003",
      merchant: "Global Payments",
      type: "Sanctioned Entity Match",
      risk: "Critical",
      date: "2024-03-17",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AML Monitoring</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage anti-money laundering alerts</p>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{alert.merchant}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.type}</p>
                    <p className="text-xs text-muted-foreground">
                      Alert ID: {alert.id} • {alert.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        alert.risk === "Critical"
                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                          : alert.risk === "High"
                            ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                            : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      }
                    >
                      {alert.risk} Risk
                    </Badge>
                    <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90">
                      Investigate
                    </button>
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
