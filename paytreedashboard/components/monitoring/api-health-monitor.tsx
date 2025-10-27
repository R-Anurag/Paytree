"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const responseTimeData = [
  { time: "00:00", latency: 120 },
  { time: "04:00", latency: 95 },
  { time: "08:00", latency: 145 },
  { time: "12:00", latency: 180 },
  { time: "16:00", latency: 160 },
  { time: "20:00", latency: 140 },
  { time: "23:59", latency: 125 },
]

const errorRateData = [
  { endpoint: "/payments", errors: 2, requests: 10000 },
  { endpoint: "/settlements", errors: 1, requests: 5000 },
  { endpoint: "/kyc", errors: 3, requests: 3000 },
  { endpoint: "/webhooks", errors: 0, requests: 8000 },
  { endpoint: "/merchants", errors: 1, requests: 4000 },
]

export function ApiHealthMonitor() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Response Time Trend</CardTitle>
            <CardDescription>API latency over the last 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="latency" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Error Rate by Endpoint</CardTitle>
            <CardDescription>Errors per 10,000 requests</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={errorRateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" />
                <XAxis dataKey="endpoint" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="errors" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Endpoint Health</CardTitle>
          <CardDescription>Detailed metrics for each API endpoint</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {errorRateData.map((endpoint, idx) => (
              <div key={idx} className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{endpoint.endpoint}</p>
                  <Badge variant={endpoint.errors === 0 ? "default" : "secondary"}>{endpoint.errors} errors</Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{endpoint.requests.toLocaleString()} requests</span>
                  <span>Error rate: {((endpoint.errors / endpoint.requests) * 100).toFixed(3)}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
