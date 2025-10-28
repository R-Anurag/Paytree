"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart3, Activity } from "lucide-react"

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* Analytics Navigation */}
      <div className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex gap-2">
          <Link href="/dashboard/analytics">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </Button>
          </Link>
          <Link href="/dashboard/analytics/real-time">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
              <Activity className="w-4 h-4 mr-2" />
              Real-Time
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      {children}
    </div>
  )
}
