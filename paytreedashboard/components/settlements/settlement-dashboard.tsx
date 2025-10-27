"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp } from "lucide-react"

export function SettlementDashboard() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Settlements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-3xl font-bold text-foreground">$8.7M</div>
            <p className="text-sm text-muted-foreground">342 merchants awaiting payout</p>
            <Button className="w-full mt-2">Process Now</Button>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Next Scheduled Payout</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-lg font-semibold text-foreground">Tomorrow</p>
                <p className="text-xs text-muted-foreground">2024-03-21 at 02:00 UTC</p>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              View Schedule
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Settlement Success Rate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-lg font-semibold text-foreground">99.8%</p>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: "99.8%" }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Settlement Calendar */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Settlement Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 35 }).map((_, idx) => {
              const day = idx - 5
              const isCurrentMonth = day >= 1 && day <= 31
              const isSettlementDay = isCurrentMonth && day % 7 === 0
              return (
                <div
                  key={idx}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium ${
                    isCurrentMonth
                      ? isSettlementDay
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                      : "text-muted-foreground/30"
                  }`}
                >
                  {isCurrentMonth ? day : ""}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Settlements */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Recent Settlements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "2024-03-19", amount: "$2.4M", merchants: 342, status: "completed" },
              { date: "2024-03-18", amount: "$2.1M", merchants: 328, status: "completed" },
              { date: "2024-03-17", amount: "$1.9M", merchants: 315, status: "completed" },
            ].map((settlement) => (
              <div
                key={settlement.date}
                className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{settlement.date}</p>
                  <p className="text-xs text-muted-foreground">{settlement.merchants} merchants</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{settlement.amount}</p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                    {settlement.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
