"use client"

import { Card } from "@/components/ui/card"
import { Activity, Clock, MapPin, Smartphone } from "lucide-react"

interface RecentActivity {
  id: string
  linkTitle: string
  timestamp: string
  device: string
  location: string
}

const recentActivities: RecentActivity[] = [
  {
    id: "1",
    linkTitle: "My Portfolio",
    timestamp: "2 minutes ago",
    device: "iPhone 14",
    location: "San Francisco, CA",
  },
  {
    id: "2",
    linkTitle: "GitHub",
    timestamp: "5 minutes ago",
    device: "Chrome on Windows",
    location: "New York, NY",
  },
  {
    id: "3",
    linkTitle: "Twitter",
    timestamp: "12 minutes ago",
    device: "Safari on Mac",
    location: "London, UK",
  },
  {
    id: "4",
    linkTitle: "LinkedIn",
    timestamp: "18 minutes ago",
    device: "Chrome on Android",
    location: "Toronto, CA",
  },
  {
    id: "5",
    linkTitle: "My Portfolio",
    timestamp: "25 minutes ago",
    device: "Firefox on Linux",
    location: "Berlin, DE",
  },
]

export default function RealTimeAnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Real-Time Analytics</h1>
        <p className="text-slate-400">Live activity on your links</p>
      </div>

      {/* Live Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-slate-400 text-sm">Active Now</p>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-cyan-400" />
            <div>
              <p className="text-slate-400 text-sm">Today's Clicks</p>
              <p className="text-2xl font-bold">247</p>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-purple-400" />
            <div>
              <p className="text-slate-400 text-sm">Countries</p>
              <p className="text-2xl font-bold">18</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-slate-800/50 border-slate-700 p-6">
        <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm mb-1">{activity.linkTitle}</p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Smartphone className="w-3 h-3" />
                    {activity.device}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {activity.location}
                  </span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-slate-400">{activity.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
