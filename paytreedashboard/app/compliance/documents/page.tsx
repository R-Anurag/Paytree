"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DocumentVerificationPage() {
  const documents = [
    { id: "DOC-001", merchant: "TechStore Inc", type: "Business License", status: "Verified", date: "2024-03-15" },
    { id: "DOC-002", merchant: "Digital Services", type: "Tax ID", status: "Pending", date: "2024-03-18" },
    { id: "DOC-003", merchant: "Global Payments", type: "Bank Statement", status: "Rejected", date: "2024-03-10" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Document Verification</h1>
          <p className="text-muted-foreground mt-1">Review and verify merchant documents</p>
        </div>

        <div className="space-y-4">
          {documents.map((doc) => (
            <Card key={doc.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{doc.merchant}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {doc.type} • {doc.id}
                    </p>
                    <p className="text-xs text-muted-foreground">Submitted: {doc.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        doc.status === "Verified"
                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                          : doc.status === "Pending"
                            ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                            : "bg-red-500/20 text-red-400 border-red-500/30"
                      }
                    >
                      {doc.status}
                    </Badge>
                    <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90">
                      Review
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
