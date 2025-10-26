"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function DataExportPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Data Export</h1>
          <p className="text-muted-foreground mt-1">Export analytics and transaction data</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Export Transactions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Date Range</label>
                <div className="flex gap-2 mt-2">
                  <input
                    type="date"
                    className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                  />
                  <input
                    type="date"
                    className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Format</label>
                <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>CSV</option>
                  <option>JSON</option>
                  <option>Excel</option>
                </select>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Export Data</Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Export Reports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Report Type</label>
                <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>Revenue Report</option>
                  <option>Settlement Report</option>
                  <option>Compliance Report</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Period</label>
                <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>Monthly</option>
                  <option>Quarterly</option>
                  <option>Yearly</option>
                </select>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Generate Report</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
