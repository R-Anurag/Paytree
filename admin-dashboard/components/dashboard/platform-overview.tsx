"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "00:00", volume: 2400, transactions: 2210 },
  { time: "04:00", volume: 1398, transactions: 2290 },
  { time: "08:00", volume: 9800, transactions: 2000 },
  { time: "12:00", volume: 3908, transactions: 2108 },
  { time: "16:00", volume: 4800, transactions: 2210 },
  { time: "20:00", volume: 3800, transactions: 2290 },
  { time: "24:00", volume: 4300, transactions: 2100 },
]

export function PlatformOverview() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Platform Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: `1px solid var(--color-border)`,
                borderRadius: "8px",
              }}
            />
            <Line type="monotone" dataKey="volume" stroke="var(--color-chart-1)" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="transactions" stroke="var(--color-chart-2)" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
