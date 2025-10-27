"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from "lucide-react"

export function AMLMonitoring() {
  const alerts = [
    {
      id: "AML-001",
      merchant: "Global Payments Co",
      type: "High Transaction Volume",
      severity: "high",
      timestamp: "2024-03-20 14:32",
      status: "active",
    },
    {
      id: "AML-002",
      merchant: "Tech Innovations Ltd",
      type: "Unusual Pattern Detected",
      severity: "medium",
      timestamp: "2024-03-20 12:15",
      status: "investigating",
    },
    {
      id: "AML-003",
      merchant: "Digital Commerce Inc",
      type: "Sanctions List Match",
      severity: "critical",
      timestamp: "2024-03-20 10:45",
      status: "escalated",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Active Alerts */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Active AML Alerts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-4 bg-secondary/30 rounded-lg border border-border/50">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">{alert.merchant}</p>
                    <Badge
                      className={
                        alert.severity === "critical"
                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                          : alert.severity === "high"
                            ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                            : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      }
                    >
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{alert.type}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">{alert.status}</Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Screening Results */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Sanctions Screening Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { list: "OFAC SDN", matches: 0, lastCheck: "2024-03-20 14:00" },
              { list: "EU Consolidated List", matches: 1, lastCheck: "2024-03-20 14:00" },
              { list: "UN Security Council", matches: 0, lastCheck: "2024-03-20 14:00" },
              { list: "HM Treasury", matches: 0, lastCheck: "2024-03-20 14:00" },
            ].map((result) => (
              <div
                key={result.list}
                className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{result.list}</p>
                  <p className="text-xs text-muted-foreground">{result.lastCheck}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${result.matches > 0 ? "text-red-500" : "text-green-500"}`}>
                    {result.matches} match{result.matches !== 1 ? "es" : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Due Diligence */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Enhanced Due Diligence Cases</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { merchant: "Crypto Solutions", reason: "High Risk Jurisdiction", status: "pending" },
              { merchant: "Global Payments Co", reason: "Unusual Transaction Pattern", status: "in-progress" },
            ].map((edd) => (
              <div key={edd.merchant} className="p-3 bg-secondary/30 rounded-lg border border-border/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{edd.merchant}</p>
                    <p className="text-xs text-muted-foreground">{edd.reason}</p>
                  </div>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">{edd.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
