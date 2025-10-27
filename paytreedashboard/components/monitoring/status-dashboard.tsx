"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, XCircle } from "lucide-react"

const services = [
  {
    name: "Payment Processing",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "15 days ago",
    responseTime: "120ms",
  },
  {
    name: "Settlement Engine",
    status: "operational",
    uptime: "99.97%",
    lastIncident: "8 days ago",
    responseTime: "180ms",
  },
  {
    name: "KYC Verification",
    status: "operational",
    uptime: "99.95%",
    lastIncident: "3 days ago",
    responseTime: "250ms",
  },
  {
    name: "Webhook Delivery",
    status: "operational",
    uptime: "99.98%",
    lastIncident: "12 days ago",
    responseTime: "95ms",
  },
  {
    name: "API Gateway",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "20 days ago",
    responseTime: "50ms",
  },
  {
    name: "Database Cluster",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "25 days ago",
    responseTime: "15ms",
  },
  {
    name: "Cache Layer",
    status: "operational",
    uptime: "99.98%",
    lastIncident: "10 days ago",
    responseTime: "5ms",
  },
  {
    name: "Message Queue",
    status: "operational",
    uptime: "99.96%",
    lastIncident: "5 days ago",
    responseTime: "30ms",
  },
]

const statusIcons = {
  operational: <CheckCircle className="w-5 h-5 text-green-500" />,
  degraded: <AlertCircle className="w-5 h-5 text-yellow-500" />,
  down: <XCircle className="w-5 h-5 text-red-500" />,
}

const statusColors = {
  operational: "bg-green-500/10 text-green-700",
  degraded: "bg-yellow-500/10 text-yellow-700",
  down: "bg-red-500/10 text-red-700",
}

export function StatusDashboard() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
          <CardDescription>Real-time status of all platform services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  {statusIcons[service.status]}
                  <div>
                    <p className="font-medium">{service.name}</p>
                    <p className="text-xs text-muted-foreground">Last incident: {service.lastIncident}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{service.responseTime}</p>
                    <p className="text-xs text-muted-foreground">Response time</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{service.uptime}</p>
                    <p className="text-xs text-muted-foreground">Uptime</p>
                  </div>
                  <Badge className={statusColors[service.status]}>{service.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
