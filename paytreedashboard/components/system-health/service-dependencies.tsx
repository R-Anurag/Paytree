"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const dependencies = [
  {
    name: "Payment Gateway",
    provider: "Stripe",
    status: "operational",
    latency: "45ms",
    uptime: "99.99%",
    lastCheck: "2 minutes ago",
  },
  {
    name: "KYC Provider",
    provider: "Onfido",
    status: "operational",
    latency: "120ms",
    uptime: "99.95%",
    lastCheck: "1 minute ago",
  },
  {
    name: "AML Service",
    provider: "Sanction Scanner",
    status: "operational",
    latency: "85ms",
    uptime: "99.98%",
    lastCheck: "3 minutes ago",
  },
  {
    name: "Email Service",
    provider: "SendGrid",
    status: "operational",
    latency: "30ms",
    uptime: "99.99%",
    lastCheck: "1 minute ago",
  },
  {
    name: "SMS Service",
    provider: "Twilio",
    status: "operational",
    latency: "50ms",
    uptime: "99.97%",
    lastCheck: "2 minutes ago",
  },
  {
    name: "Analytics",
    provider: "Mixpanel",
    status: "operational",
    latency: "25ms",
    uptime: "99.99%",
    lastCheck: "1 minute ago",
  },
]

const statusColors = {
  operational: "bg-green-500/10 text-green-700",
  degraded: "bg-yellow-500/10 text-yellow-700",
  down: "bg-red-500/10 text-red-700",
}

export function ServiceDependencies() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>External Service Dependencies</CardTitle>
          <CardDescription>Status of third-party services and integrations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {dependencies.map((dep, idx) => (
              <div key={idx} className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="font-medium">{dep.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">Provider: {dep.provider}</p>
                  </div>
                  <Badge className={statusColors[dep.status]}>{dep.status}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Latency</p>
                    <p className="font-medium">{dep.latency}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Uptime</p>
                    <p className="font-medium">{dep.uptime}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Last Health Check</p>
                    <p className="font-medium">{dep.lastCheck}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
