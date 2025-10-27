"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const resourceData = [
  { time: "00:00", cpu: 28, memory: 55, disk: 42 },
  { time: "04:00", cpu: 32, memory: 58, disk: 43 },
  { time: "08:00", cpu: 45, memory: 65, disk: 44 },
  { time: "12:00", cpu: 52, memory: 70, disk: 45 },
  { time: "16:00", cpu: 38, memory: 62, disk: 45 },
  { time: "20:00", cpu: 35, memory: 60, disk: 45 },
  { time: "23:59", cpu: 34, memory: 62, disk: 45 },
]

const resources = [
  { name: "CPU", usage: 34, limit: 100, unit: "%", status: "healthy" },
  { name: "Memory", usage: 62, limit: 100, unit: "%", status: "healthy" },
  { name: "Disk", usage: 45, limit: 100, unit: "%", status: "healthy" },
  { name: "Network", usage: 2.3, limit: 10, unit: "GB/h", status: "healthy" },
]

export function ResourceMonitor() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Resource Usage Trend</CardTitle>
          <CardDescription>System resources over the last 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={resourceData}>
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
              <Legend />
              <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="memory" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="disk" stroke="#ec4899" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Resource Allocation</CardTitle>
          <CardDescription>Real-time resource usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {resources.map((resource, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{resource.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {resource.usage} {resource.unit}
                  </p>
                </div>
                <Progress value={(resource.usage / resource.limit) * 100} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
