"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Users, MousePointerClick, Eye } from "lucide-react"

const timeSeriesData = [
  { date: "Jan 1", clicks: 120, views: 240, visitors: 45 },
  { date: "Jan 2", clicks: 200, views: 320, visitors: 67 },
  { date: "Jan 3", clicks: 150, views: 280, visitors: 52 },
  { date: "Jan 4", clicks: 280, views: 420, visitors: 89 },
  { date: "Jan 5", clicks: 190, views: 350, visitors: 61 },
  { date: "Jan 6", clicks: 230, views: 410, visitors: 78 },
  { date: "Jan 7", clicks: 200, views: 380, visitors: 71 },
]

const linkPerformanceData = [
  { name: "My Portfolio", clicks: 450, views: 890, ctr: 50.6 },
  { name: "GitHub", clicks: 320, views: 620, ctr: 51.6 },
  { name: "Twitter", clicks: 280, views: 540, ctr: 51.9 },
  { name: "LinkedIn", clicks: 220, views: 480, ctr: 45.8 },
]

const deviceData = [
  { name: "Mobile", value: 65, color: "#06b6d4" },
  { name: "Desktop", value: 30, color: "#0ea5e9" },
  { name: "Tablet", value: 5, color: "#0284c7" },
]

const referrerData = [
  { name: "Direct", value: 45, color: "#06b6d4" },
  { name: "Twitter", value: 25, color: "#0ea5e9" },
  { name: "LinkedIn", value: 20, color: "#0284c7" },
  { name: "Other", value: 10, color: "#0369a1" },
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-slate-400">Track your link performance and engagement metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Total Clicks</p>
              <p className="text-3xl font-bold">1,660</p>
              <p className="text-xs text-green-400 mt-2">+12% from last week</p>
            </div>
            <MousePointerClick className="w-8 h-8 text-cyan-400 opacity-50" />
          </div>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Total Views</p>
              <p className="text-3xl font-bold">3,280</p>
              <p className="text-xs text-green-400 mt-2">+8% from last week</p>
            </div>
            <Eye className="w-8 h-8 text-blue-400 opacity-50" />
          </div>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Unique Visitors</p>
              <p className="text-3xl font-bold">463</p>
              <p className="text-xs text-green-400 mt-2">+15% from last week</p>
            </div>
            <Users className="w-8 h-8 text-purple-400 opacity-50" />
          </div>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">Avg. CTR</p>
              <p className="text-3xl font-bold">50.6%</p>
              <p className="text-xs text-slate-400 mt-2">Click-through rate</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400 opacity-50" />
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Time Series Chart */}
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h2 className="text-lg font-semibold mb-6">Clicks & Views Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Line type="monotone" dataKey="clicks" stroke="#06b6d4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="views" stroke="#0ea5e9" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Device Breakdown */}
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h2 className="text-lg font-semibold mb-6">Traffic by Device</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Link Performance Table */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-8">
        <h2 className="text-lg font-semibold mb-6">Link Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Link</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Clicks</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Views</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">CTR</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Trend</th>
              </tr>
            </thead>
            <tbody>
              {linkPerformanceData.map((link, index) => (
                <tr key={index} className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{link.name}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-medium">
                      {link.clicks}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-400">{link.views}</td>
                  <td className="px-4 py-3 text-sm text-slate-400">{link.ctr}%</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="text-green-400 text-xs font-medium">↑ 12%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Traffic Sources */}
      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h2 className="text-lg font-semibold mb-6">Traffic Sources</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={referrerData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {referrerData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h2 className="text-lg font-semibold mb-6">Top Performing Links</h2>
          <div className="space-y-4">
            {linkPerformanceData.slice(0, 4).map((link, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium">{link.name}</p>
                  <p className="text-xs text-slate-400">{link.clicks} clicks</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-cyan-400">{link.ctr}%</p>
                  <p className="text-xs text-slate-400">CTR</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
