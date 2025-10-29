"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart3, CheckCircle } from "lucide-react"

const stats = [
  {
    title: "Total Volume",
    value: "$2.4M",
    change: "+12.5%",
    trend: "up",
    icon: <DollarSign className="w-5 h-5" />,
  },
  {
    title: "Active Merchants",
    value: "1,247",
    change: "+8.2%",
    trend: "up",
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: "Transactions (24h)",
    value: "45.2K",
    change: "+5.1%",
    trend: "up",
    icon: <BarChart3 className="w-5 h-5" />,
  },
  {
    title: "Settlement Rate",
    value: "99.8%",
    change: "-0.2%",
    trend: "down",
    icon: <CheckCircle className="w-5 h-5" />,
  },
]

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <span className="text-primary">{stat.icon}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
