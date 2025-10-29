"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomReportBuilder } from "@/components/analytics/custom-report-builder"
import { ComplianceReports } from "@/components/analytics/compliance-reports"

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Create and manage custom reports</p>
        </div>

        <Tabs defaultValue="custom" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="custom">Custom Reports</TabsTrigger>
            <TabsTrigger value="compliance">Compliance Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="custom">
            <CustomReportBuilder />
          </TabsContent>

          <TabsContent value="compliance">
            <ComplianceReports />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
