"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ChevronDown, RefreshCw } from 'lucide-react'

export function SettlementsOverview() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-medium text-foreground">Overview</h2>
          <Button variant="ghost" size="sm" className="gap-1.5">
            0 mins ago
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="link" className="text-primary">My Settlement Cycle</Button>
          <Button variant="link" className="text-primary">Documentation →</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-5 flex flex-col gap-3">
          <div className="text-sm text-muted-foreground">Current balance</div>
          <div className="text-3xl font-semibold">$ 0.00</div>
          <Button size="sm" className="w-fit">⚡ Settle Now</Button>
        </Card>

        <Card className="p-5">
          <div className="text-sm text-muted-foreground">Settlement due today</div>
          <div className="text-3xl font-semibold">$ 0.00</div>
        </Card>

        <Card className="p-5 flex items-start justify-between">
          <div>
            <div className="text-sm text-muted-foreground">Previous settlement</div>
            <div className="text-3xl font-semibold">$ 1.95</div>
          </div>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            Processed
          </Badge>
        </Card>

        <Card className="p-5">
          <div className="text-sm text-muted-foreground">Upcoming settlement</div>
          <div className="text-3xl font-semibold">NA</div>
        </Card>
      </div>
    </section>
  )
}
