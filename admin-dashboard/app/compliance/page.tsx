"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { KYCReviewQueue } from "@/components/compliance/kyc-review-queue"
import { DocumentReviewPanel } from "@/components/compliance/document-review-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ComplianceDashboard } from "@/components/compliance/compliance-dashboard"
import { AMLMonitoring } from "@/components/compliance/aml-monitoring"

export default function CompliancePage() {
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Compliance Center</h1>
            <p className="text-muted-foreground mt-1">KYC reviews, AML monitoring, and regulatory compliance</p>
          </div>
        </div>

        <Tabs defaultValue="kyc" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="kyc">KYC Queue</TabsTrigger>
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="aml">AML Monitoring</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="kyc" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <KYCReviewQueue onSelectSubmission={setSelectedSubmission} />
              </div>
              {selectedSubmission && (
                <div>
                  <DocumentReviewPanel submissionId={selectedSubmission} onClose={() => setSelectedSubmission(null)} />
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-6">
            <ComplianceDashboard />
          </TabsContent>

          <TabsContent value="aml" className="space-y-6">
            <AMLMonitoring />
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <ComplianceReports />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

function ComplianceReports() {
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Generate Compliance Reports</h3>
        <div className="space-y-4">
          {[
            { title: "Daily KYC Report", description: "KYC approvals and rejections", frequency: "Daily" },
            { title: "AML Activity Report", description: "Suspicious activity alerts", frequency: "Weekly" },
            { title: "Transaction Volume Report", description: "By jurisdiction and merchant", frequency: "Monthly" },
            { title: "Regulatory Filing", description: "Compliance checklist status", frequency: "Quarterly" },
          ].map((report) => (
            <div
              key={report.title}
              className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border/50"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{report.title}</p>
                <p className="text-xs text-muted-foreground">{report.description}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-2">{report.frequency}</p>
                <button className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded hover:bg-primary/90">
                  Generate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
