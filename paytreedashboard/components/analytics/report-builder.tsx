"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, FileText } from "lucide-react"
import { useState } from "react"

const savedReports = [
  {
    id: 1,
    name: "Monthly Revenue Report",
    type: "Revenue",
    lastRun: "2 days ago",
    schedule: "Monthly",
  },
  {
    id: 2,
    name: "Merchant Performance Analysis",
    type: "Merchant",
    lastRun: "1 day ago",
    schedule: "Weekly",
  },
  {
    id: 3,
    name: "Transaction Failure Analysis",
    type: "Transactions",
    lastRun: "3 hours ago",
    schedule: "Daily",
  },
  {
    id: 4,
    name: "Compliance & KYC Summary",
    type: "Compliance",
    lastRun: "5 days ago",
    schedule: "Monthly",
  },
]

export function ReportBuilder() {
  const [showBuilder, setShowBuilder] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Custom Reports</h3>
        <Button onClick={() => setShowBuilder(!showBuilder)} className="gap-2">
          <Plus className="h-4 w-4" />
          New Report
        </Button>
      </div>

      {showBuilder && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Create Custom Report</CardTitle>
            <CardDescription>Build a report tailored to your needs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-2 block">Report Name</label>
                <Input placeholder="e.g., Q1 Revenue Analysis" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Report Type</label>
                <select className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm">
                  <option>Revenue</option>
                  <option>Merchant</option>
                  <option>Transactions</option>
                  <option>Compliance</option>
                  <option>Custom</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Date Range</label>
                <select className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>Custom</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Schedule</label>
                <select className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm">
                  <option>One-time</option>
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Create Report</Button>
              <Button variant="outline" onClick={() => setShowBuilder(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-2">
        {savedReports.map((report) => (
          <Card key={report.id} className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                      <span>{report.type}</span>
                      <span>{report.schedule}</span>
                      <span>Last run: {report.lastRun}</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
