"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, CheckCircle, XCircle } from "lucide-react"

interface DocumentReviewPanelProps {
  submissionId: string
  onClose: () => void
}

export function DocumentReviewPanel({ submissionId, onClose }: DocumentReviewPanelProps) {
  const [decision, setDecision] = useState<"approve" | "reject" | "request-info" | null>(null)
  const [notes, setNotes] = useState("")

  const submission = {
    id: submissionId,
    merchant: "Global Payments Co",
    riskLevel: "high",
    documents: [
      { name: "Business License", status: "verified", ocrData: "License #: BL-2024-001234" },
      { name: "ID Document", status: "verified", ocrData: "Passport #: P123456789" },
      { name: "Proof of Address", status: "pending", ocrData: "Address verified" },
    ],
  }

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Document Review</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-4">
        {/* Submission Info */}
        <div className="space-y-2 pb-4 border-b border-border">
          <p className="text-sm font-medium text-foreground">{submission.merchant}</p>
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">High Risk</Badge>
        </div>

        {/* Documents */}
        <Tabs defaultValue="documents" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
          </TabsList>

          <TabsContent value="documents" className="space-y-3">
            {submission.documents.map((doc) => (
              <div key={doc.name} className="p-3 bg-secondary/30 rounded-lg border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">{doc.name}</p>
                  {doc.status === "verified" ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-yellow-500" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{doc.ocrData}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="verification" className="space-y-3">
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm text-foreground">Document validity confirmed</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm text-foreground">Information matches</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-foreground">No fraud indicators</span>
              </label>
            </div>
          </TabsContent>
        </Tabs>

        {/* Decision Section */}
        <div className="space-y-3 pt-4 border-t border-border">
          <p className="text-sm font-medium text-foreground">Decision</p>
          <div className="space-y-2">
            {[
              { value: "approve", label: "Approve", color: "bg-green-500/20 text-green-400" },
              { value: "reject", label: "Reject", color: "bg-red-500/20 text-red-400" },
              { value: "request-info", label: "Request More Info", color: "bg-yellow-500/20 text-yellow-400" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setDecision(option.value as any)}
                className={`w-full px-3 py-2 rounded-lg border transition-colors text-sm font-medium ${
                  decision === option.value
                    ? `${option.color} border-current`
                    : "bg-secondary/30 text-foreground border-border/50 hover:border-border"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Internal Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes about this submission..."
            className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            rows={3}
          />
        </div>

        {/* Submit */}
        <Button className="w-full" disabled={!decision}>
          Submit Decision
        </Button>
      </CardContent>
    </Card>
  )
}
