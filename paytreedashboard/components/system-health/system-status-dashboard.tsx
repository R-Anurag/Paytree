"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react"

const services = [
  {
    name: "API Server",
    status: "operational",
    uptime: "99.98%",
    responseTime: "45ms",
    lastIncident: "5 days ago",
  },
  {
    name: "Database",
    status: "operational",
    uptime: "99.99%",
    responseTime: "12ms",
    lastIncident: "2 weeks ago",
  },
  {
    name: "Blockchain Nodes",
    status: "operational",
    uptime: "99.95%",
    responseTime: "120ms",
    lastIncident: "3 days ago",
  },
  {
    name: "TYLT API Integration",
    status: "operational",
    uptime: "99.97%",
    responseTime: "85ms",
    lastIncident: "1 week ago",
  },
  {
    name: "Webhook Service",
    status: "operational",
    uptime: "99.99%",
    responseTime: "25ms",
    lastIncident: "10 days ago",
  },
  {
    name: "Email Service",
    status: "operational",
    uptime: "99.98%",
    responseTime: "30ms",
    lastIncident: "4 days ago",
  },
]

const statusConfig = {
  operational: {
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-500/10",
    badge: "bg-green-500/20 text-green-700 border-green-500/30",
  },
  degraded: {
    icon: AlertTriangle,
    color: "text-yellow-600",
    bg: "bg-yellow-500/10",
    badge: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30",
  },
  down: {
    icon: AlertCircle,
    color: "text-red-600",
    bg: "bg-red-500/10",
    badge: "bg-red-500/20 text-red-700 border-red-500/30",
  },
}

export function SystemStatusDashboard() {
  const config = statusConfig.operational

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Service Status Overview</CardTitle>
          <CardDescription>Real-time status of all critical services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const serviceConfig = statusConfig[service.status]
              const Icon = serviceConfig.icon

              return (
                <div key={idx} className={`p-4 rounded-lg border border-border ${serviceConfig.bg}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-5 h-5 ${serviceConfig.color}`} />
                      <p className="font-medium text-sm">{service.name}</p>
                    </div>
                    <Badge className={serviceConfig.badge}>{service.status}</Badge>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Uptime</span>
                      <span className="font-medium">{service.uptime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Response Time</span>
                      <span className="font-medium">{service.responseTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Incident</span>
                      <span className="font-medium">{service.lastIncident}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Alerts</CardTitle>
          <CardDescription>Active system alerts and notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-sm">High Memory Usage</p>
                <p className="text-xs text-muted-foreground mt-1">Memory usage at 85% on primary database</p>
              </div>
              <Button variant="ghost" size="sm">
                Dismiss
              </Button>
            </div>

            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-sm">Scheduled Maintenance</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Database maintenance scheduled for tonight at 2 AM UTC
                </p>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
