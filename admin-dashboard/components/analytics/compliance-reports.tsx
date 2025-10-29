"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText } from "lucide-react"

const complianceReports = [
  {
    id: 1,
    name: "ANEESH Approved Report",
    description: "Daily KYC approval and rejection statistics",
    frequency: "Daily",
    lastGenerated: "2024-03-20 08:00",
    status: "ready",
  },
  {
    id: 2,
    name: "AML Activity Report",
    description: "Suspicious activity and transaction pattern analysis",
    frequency: "Daily",
    lastGenerated: "2024-03-20 08:00",
    status: "ready",
  },
  {
    id: 3,
    name: "Transaction Volume by Jurisdiction",
    description: "Geographic breakdown of transaction volumes",
    frequency: "Weekly",
    lastGenerated: "2024-03-18 09:00",
    status: "ready",
  },
  {
    id: 4,
    name: "High-Risk Activity Summary",
    description: "Summary of flagged transactions and merchants",
    frequency: "Weekly",
    lastGenerated: "2024-03-18 09:00",
    status: "ready",
  },
  {
    id: 5,
    name: "Regulatory Filing Preparation",
    description: "Data export for regulatory compliance filings",
    frequency: "Monthly",
    lastGenerated: "2024-03-01 10:00",
    status: "ready",
  },
]

export function ComplianceReports() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {complianceReports.map((report) => (
          <Card key={report.id} className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>Frequency: {report.frequency}</span>
                      <span>Last generated: {report.lastGenerated}</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Ready</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
