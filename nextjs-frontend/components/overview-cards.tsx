"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info, ChevronRight, RefreshCw, AlertTriangle, XCircle } from "lucide-react"
import Link from "next/link"

export function OverviewCards() {
  return (
    <div className="space-y-4">
      {/* Collected Amount Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-2 mb-3">
            <h3 className="text-sm font-medium text-muted-foreground">Collected Amount</h3>
            <Info className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-4xl font-semibold text-foreground mb-1">₹0.00</div>
          <p className="text-sm text-muted-foreground">from 0 captured payments</p>
        </CardContent>
      </Card>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Refunds Card */}
        <Link href="/transactions/refunds" className="block">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-info" />
                  <h3 className="font-medium text-foreground">Refunds</h3>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-2xl font-semibold text-foreground">₹0</span>
                <span className="text-sm text-muted-foreground">.00</span>
              </div>
              <p className="text-sm text-muted-foreground">0 processed</p>
            </CardContent>
          </Card>
        </Link>

        {/* Disputes Card */}
        <Link href="/transactions/disputes" className="block">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <h3 className="font-medium text-foreground">Disputes</h3>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
                <Button asChild variant="link" className="h-auto p-0 text-primary">
                  <span>View All →</span>
                </Button>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-2xl font-semibold text-foreground">₹0</span>
                <span className="text-sm text-muted-foreground">.00</span>
              </div>
              <p className="text-sm text-muted-foreground">0 open • 0 under-review</p>
            </CardContent>
          </Card>
        </Link>

        {/* Failed Card */}
        <Link href="/transactions/failed" className="block">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-destructive" />
                  <h3 className="font-medium text-foreground">Failed</h3>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="text-2xl font-semibold text-foreground mb-1">0</div>
              <p className="text-sm text-muted-foreground">payments</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
