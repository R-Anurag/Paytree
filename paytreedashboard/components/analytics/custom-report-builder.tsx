"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Save, Download, Clock } from "lucide-react"

const availableMetrics = [
  { id: "volume", label: "Transaction Volume", category: "transactions" },
  { id: "count", label: "Transaction Count", category: "transactions" },
  { id: "success_rate", label: "Success Rate", category: "transactions" },
  { id: "avg_value", label: "Average Value", category: "transactions" },
  { id: "revenue", label: "Platform Revenue", category: "revenue" },
  { id: "fees", label: "Total Fees", category: "revenue" },
  { id: "merchant_count", label: "Active Merchants", category: "merchants" },
  { id: "merchant_growth", label: "Merchant Growth", category: "merchants" },
  { id: "kyc_approved", label: "KYC Approved", category: "compliance" },
  { id: "kyc_pending", label: "KYC Pending", category: "compliance" },
]

const savedReports = [
  { id: 1, name: "Daily Revenue Report", schedule: "Daily", lastRun: "2024-03-20 08:00" },
  { id: 2, name: "Weekly Merchant Summary", schedule: "Weekly", lastRun: "2024-03-18 09:00" },
  { id: 3, name: "Monthly Compliance Report", schedule: "Monthly", lastRun: "2024-03-01 10:00" },
]

export function CustomReportBuilder() {
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([])
  const [reportName, setReportName] = useState("")
  const [dateRange, setDateRange] = useState("7d")
  const [visualization, setVisualization] = useState("table")
  const [schedule, setSchedule] = useState("none")

  const toggleMetric = (id: string) => {
    setSelectedMetrics((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]))
  }

  const handleSaveReport = () => {
    console.log("Saving report:", { reportName, selectedMetrics, dateRange, visualization, schedule })
    alert("Report saved successfully!")
  }

  return (
    <Tabs defaultValue="builder" className="space-y-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="builder">Report Builder</TabsTrigger>
        <TabsTrigger value="saved">Saved Reports</TabsTrigger>
      </TabsList>

      {/* Report Builder Tab */}
      <TabsContent value="builder" className="space-y-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Create Custom Report</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Report Name */}
            <div>
              <label className="text-sm font-medium text-foreground">Report Name</label>
              <Input
                placeholder="e.g., Weekly Revenue Analysis"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1d">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                    <SelectItem value="90d">Last 90 Days</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Visualization Type</label>
                <Select value={visualization} onValueChange={setVisualization}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="table">Table</SelectItem>
                    <SelectItem value="chart">Chart</SelectItem>
                    <SelectItem value="graph">Graph</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Metrics Selection */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Select Metrics</label>
              <div className="space-y-3">
                {["transactions", "revenue", "merchants", "compliance"].map((category) => (
                  <div key={category}>
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">{category}</p>
                    <div className="space-y-2 ml-2">
                      {availableMetrics
                        .filter((m) => m.category === category)
                        .map((metric) => (
                          <div key={metric.id} className="flex items-center gap-2">
                            <Checkbox
                              checked={selectedMetrics.includes(metric.id)}
                              onCheckedChange={() => toggleMetric(metric.id)}
                            />
                            <label className="text-sm text-foreground cursor-pointer">{metric.label}</label>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div>
              <label className="text-sm font-medium text-foreground">Schedule Report</label>
              <Select value={schedule} onValueChange={setSchedule}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Schedule</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button variant="outline" className="gap-2 bg-transparent flex-1">
                <Download className="w-4 h-4" />
                Preview
              </Button>
              <Button onClick={handleSaveReport} className="gap-2 flex-1">
                <Save className="w-4 h-4" />
                Save Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Saved Reports Tab */}
      <TabsContent value="saved" className="space-y-4">
        <div className="flex justify-end">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Report
          </Button>
        </div>

        <div className="grid gap-4">
          {savedReports.map((report) => (
            <Card key={report.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">{report.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {report.schedule}
                      </span>
                      <span>Last run: {report.lastRun}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="bg-transparent">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Download className="w-4 h-4" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  )
}
