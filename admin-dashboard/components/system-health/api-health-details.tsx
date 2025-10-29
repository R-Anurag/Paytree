"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, AlertCircle } from "lucide-react"

const apiEndpoints = [
  {
    endpoint: "/api/payments",
    status: "healthy",
    latency: "45ms",
    errorRate: "0.02%",
    rateLimitUsage: 78,
    lastCall: "2 seconds ago",
  },
  {
    endpoint: "/api/settlements",
    status: "healthy",
    latency: "65ms",
    errorRate: "0.01%",
    rateLimitUsage: 45,
    lastCall: "5 seconds ago",
  },
  {
    endpoint: "/api/kyc",
    status: "healthy",
    latency: "120ms",
    errorRate: "0.05%",
    rateLimitUsage: 62,
    lastCall: "1 minute ago",
  },
  {
    endpoint: "/api/webhooks",
    status: "healthy",
    latency: "25ms",
    errorRate: "0.00%",
    rateLimitUsage: 89,
    lastCall: "1 second ago",
  },
  {
    endpoint: "/api/merchants",
    status: "healthy",
    latency: "35ms",
    errorRate: "0.03%",
    rateLimitUsage: 34,
    lastCall: "10 seconds ago",
  },
  {
    endpoint: "/api/compliance",
    status: "healthy",
    latency: "85ms",
    errorRate: "0.01%",
    rateLimitUsage: 56,
    lastCall: "30 seconds ago",
  },
]

const statusConfig = {
  healthy: {
    icon: CheckCircle2,
    color: "text-green-600",
    badge: "bg-green-500/20 text-green-700 border-green-500/30",
  },
  degraded: {
    icon: AlertCircle,
    color: "text-yellow-600",
    badge: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30",
  },
}

export function ApiHealthDetails() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>TYLT API Endpoints</CardTitle>
          <CardDescription>Real-time health monitoring of all API endpoints</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {apiEndpoints.map((api, idx) => {
              const config = statusConfig[api.status]
              const Icon = config.icon

              return (
                <div key={idx} className="p-4 border border-border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-5 h-5 ${config.color}`} />
                      <p className="font-medium">{api.endpoint}</p>
                    </div>
                    <Badge className={config.badge}>{api.status}</Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Latency</p>
                      <p className="font-medium">{api.latency}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Error Rate</p>
                      <p className="font-medium">{api.errorRate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Rate Limit Usage</p>
                      <div className="flex items-center gap-2">
                        <Progress value={api.rateLimitUsage} className="h-1.5 flex-1" />
                        <span className="font-medium text-xs">{api.rateLimitUsage}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Last Call</p>
                      <p className="font-medium">{api.lastCall}</p>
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
          <CardTitle>API Version Information</CardTitle>
          <CardDescription>Current API versions and compatibility</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Current Version</p>
              <p className="text-2xl font-bold">v2.4.1</p>
              <p className="text-xs text-green-600 mt-1">Latest stable</p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Deprecated Versions</p>
              <p className="text-2xl font-bold">v1.x</p>
              <p className="text-xs text-yellow-600 mt-1">Sunset: 90 days</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
