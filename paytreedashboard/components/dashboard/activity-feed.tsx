"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "settlement",
    title: "Settlement Completed",
    description: "Batch #4521 processed",
    time: "2 min ago",
    icon: CheckCircle,
  },
  {
    id: 2,
    type: "alert",
    title: "High Volume Alert",
    description: "Volume spike detected",
    time: "15 min ago",
    icon: AlertCircle,
  },
  {
    id: 3,
    type: "pending",
    title: "KYC Review Pending",
    description: "Merchant #1247",
    time: "1 hour ago",
    icon: Clock,
  },
  {
    id: 4,
    type: "settlement",
    title: "Payout Initiated",
    description: "To 342 merchants",
    time: "2 hours ago",
    icon: CheckCircle,
  },
]

export function ActivityFeed() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                <Icon className="w-5 h-5 text-chart-1 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
