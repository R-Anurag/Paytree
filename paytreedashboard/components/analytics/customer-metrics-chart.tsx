"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", merchants: 800, transactions: 45000 },
  { month: "Feb", merchants: 920, transactions: 52000 },
  { month: "Mar", merchants: 1050, transactions: 61000 },
  { month: "Apr", merchants: 1150, transactions: 72000 },
  { month: "May", merchants: 1200, transactions: 85000 },
  { month: "Jun", merchants: 1247, transactions: 98000 },
]

export function CustomerMetricsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" />
        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
        <YAxis stroke="hsl(var(--muted-foreground))" />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
          }}
        />
        <Area type="monotone" dataKey="merchants" stackId="1" fill="hsl(var(--primary))" stroke="none" />
        <Area type="monotone" dataKey="transactions" stackId="2" fill="hsl(var(--accent))" stroke="none" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
