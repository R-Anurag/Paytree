"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const latencyData = [
  { endpoint: "/api/payments", p50: 45, p95: 120, p99: 250 },
  { endpoint: "/api/settlements", p50: 65, p95: 180, p99: 350 },
  { endpoint: "/api/kyc", p50: 120, p95: 300, p99: 500 },
  { endpoint: "/api/webhooks", p50: 25, p95: 80, p99: 150 },
  { endpoint: "/api/merchants", p50: 35, p95: 100, p99: 200 },
]

const throughputData = [
  { time: "00:00", requests: 2400, errors: 12 },
  { time: "04:00", requests: 1800, errors: 8 },
  { time: "08:00", requests: 3200, errors: 15 },
  { time: "12:00", requests: 4100, errors: 22 },
  { time: "16:00", requests: 3500, errors: 18 },
  { time: "20:00", requests: 2800, errors: 14 },
  { time: "23:59", requests: 2100, errors: 10 },
]

export function PerformanceMetrics() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Endpoint Latency</CardTitle>
            <CardDescription>P50, P95, P99 latency in milliseconds</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" />
                <XAxis
                  dataKey="endpoint"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="p50" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="p95" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="p99" fill="#ec4899" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Request Throughput</CardTitle>
            <CardDescription>Requests and errors over 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={throughputData}>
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
                <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Average Response Time</p>
              <p className="text-2xl font-bold">78ms</p>
              <p className="text-xs text-green-600 mt-1">↓ 5% from yesterday</p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Error Rate</p>
              <p className="text-2xl font-bold">0.08%</p>
              <p className="text-xs text-green-600 mt-1">Within SLA</p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Peak Throughput</p>
              <p className="text-2xl font-bold">4,100 req/s</p>
              <p className="text-xs text-green-600 mt-1">↑ 12% from yesterday</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
