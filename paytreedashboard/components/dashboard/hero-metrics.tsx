"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Users, Clock, CheckCircle, BarChart3, CreditCard, TrendingUp, TrendingDown } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ReactNode
  status?: "healthy" | "warning" | "critical"
}

function MetricCard({ title, value, change, trend, icon, status }: MetricCardProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <div className="text-primary">{icon}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-3xl font-bold text-foreground">{value}</div>
        <div className="flex items-center gap-2">
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 text-green-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500" />
          )}
          <span className={trend === "up" ? "text-green-500 text-sm font-medium" : "text-red-500 text-sm font-medium"}>
            {change}
          </span>
        </div>
        {status && (
          <div className="flex items-center gap-2 pt-2">
            <div
              className={`w-2 h-2 rounded-full ${
                status === "healthy" ? "bg-green-500" : status === "warning" ? "bg-yellow-500" : "bg-red-500"
              }`}
            />
            <span className="text-xs text-muted-foreground capitalize">{status}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function HeroMetrics() {
  const metrics = [
    {
      title: "Total Transaction Volume",
      value: "$12.4M",
      change: "+18.5% vs last week",
      trend: "up" as const,
      icon: <DollarSign className="w-5 h-5" />,
      status: "healthy" as const,
    },
    {
      title: "Active Merchants",
      value: "2,847",
      change: "+12.3% this month",
      trend: "up" as const,
      icon: <Users className="w-5 h-5" />,
      status: "healthy" as const,
    },
    {
      title: "Pending Settlements",
      value: "$3.2M",
      change: "-5.2% vs yesterday",
      trend: "down" as const,
      icon: <Clock className="w-5 h-5" />,
      status: "warning" as const,
    },
    {
      title: "System Health",
      value: "99.98%",
      change: "+0.02% uptime",
      trend: "up" as const,
      icon: <CheckCircle className="w-5 h-5" />,
      status: "healthy" as const,
    },
    {
      title: "Success Rate",
      value: "99.7%",
      change: "+0.3% vs last week",
      trend: "up" as const,
      icon: <BarChart3 className="w-5 h-5" />,
      status: "healthy" as const,
    },
    {
      title: "Avg Transaction Value",
      value: "$4,250",
      change: "+8.1% vs last period",
      trend: "up" as const,
      icon: <CreditCard className="w-5 h-5" />,
      status: "healthy" as const,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.title} {...metric} />
      ))}
    </div>
  )
}
