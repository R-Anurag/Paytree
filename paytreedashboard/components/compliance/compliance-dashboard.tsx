"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const approvalData = [
  { day: "Mon", approved: 45, rejected: 5 },
  { day: "Tue", approved: 52, rejected: 8 },
  { day: "Wed", approved: 48, rejected: 6 },
  { day: "Thu", approved: 61, rejected: 9 },
  { day: "Fri", approved: 55, rejected: 7 },
]

const rejectionReasons = [
  { name: "Incomplete Docs", value: 35 },
  { name: "Fraud Indicators", value: 28 },
  { name: "High Risk", value: 22 },
  { name: "Other", value: 15 },
]

export function ComplianceDashboard() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "KYC Approval Rate", value: "94.2%", trend: "+2.1%" },
          { label: "Avg Review Time", value: "18.5h", trend: "-2.3h" },
          { label: "Pending Reviews", value: "23", trend: "-5" },
          { label: "High Risk Cases", value: "8", trend: "+1" },
        ].map((metric) => (
          <Card key={metric.label} className="bg-card border-border">
            <CardContent className="pt-6">
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <p className="text-2xl font-bold text-foreground mt-2">{metric.value}</p>
              <p className="text-xs text-green-500 mt-1">{metric.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>KYC Approvals vs Rejections</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={approvalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="approved" fill="var(--color-chart-1)" />
                <Bar dataKey="rejected" fill="var(--color-chart-4)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Rejection Reasons</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={rejectionReasons}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {rejectionReasons.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`var(--color-chart-${(index % 5) + 1})`} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Pending by Age */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Pending Reviews by Age</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { age: "< 24 hours", count: 12, color: "bg-green-500" },
              { age: "24-48 hours", count: 7, color: "bg-yellow-500" },
              { age: "> 48 hours", count: 4, color: "bg-red-500" },
            ].map((item) => (
              <div key={item.age} className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm text-foreground">{item.age}</p>
                </div>
                <div className="flex-1 bg-secondary rounded-full h-2">
                  <div className={`${item.color} h-2 rounded-full`} style={{ width: `${(item.count / 23) * 100}%` }} />
                </div>
                <p className="text-sm font-semibold text-foreground w-12 text-right">{item.count}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
