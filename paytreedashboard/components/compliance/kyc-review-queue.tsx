"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter } from "lucide-react"

interface KYCSubmission {
  id: string
  merchant: string
  submissionDate: string
  documentsStatus: string
  riskLevel: "low" | "medium" | "high"
  assignedReviewer: string
  status: "new" | "in-review" | "approved" | "rejected"
}

const mockSubmissions: KYCSubmission[] = [
  {
    id: "KYC-001",
    merchant: "Global Payments Co",
    submissionDate: "2024-03-20",
    documentsStatus: "3/3 uploaded",
    riskLevel: "high",
    assignedReviewer: "Unassigned",
    status: "new",
  },
  {
    id: "KYC-002",
    merchant: "Tech Innovations Ltd",
    submissionDate: "2024-03-19",
    documentsStatus: "3/3 uploaded",
    riskLevel: "medium",
    assignedReviewer: "John Smith",
    status: "in-review",
  },
  {
    id: "KYC-003",
    merchant: "Digital Commerce Inc",
    submissionDate: "2024-03-18",
    documentsStatus: "2/3 uploaded",
    riskLevel: "low",
    assignedReviewer: "Sarah Johnson",
    status: "in-review",
  },
  {
    id: "KYC-004",
    merchant: "Crypto Solutions",
    submissionDate: "2024-03-17",
    documentsStatus: "3/3 uploaded",
    riskLevel: "high",
    assignedReviewer: "Mike Chen",
    status: "in-review",
  },
]

function getRiskBadge(level: string) {
  switch (level) {
    case "low":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Low Risk</Badge>
    case "medium":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Medium Risk</Badge>
    case "high":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">High Risk</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "new":
      return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">New</Badge>
    case "in-review":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">In Review</Badge>
    case "approved":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Approved</Badge>
    case "rejected":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Rejected</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

export function KYCReviewQueue({ onSelectSubmission }: { onSelectSubmission: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredSubmissions = mockSubmissions.filter((sub) => {
    const matchesSearch =
      sub.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || sub.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>KYC Review Queue</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by merchant or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 flex-wrap">
          {["new", "in-review", "approved", "rejected"].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(statusFilter === status ? null : status)}
              className={statusFilter === status ? "" : "bg-transparent"}
            >
              {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
            </Button>
          ))}
        </div>

        {/* Queue Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Submission</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Documents</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Risk</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Reviewer</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubmissions.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => onSelectSubmission(sub.id)}
                >
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground">{sub.merchant}</p>
                    <p className="text-xs text-muted-foreground">{sub.id}</p>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{sub.submissionDate}</td>
                  <td className="py-3 px-4 text-foreground">{sub.documentsStatus}</td>
                  <td className="py-3 px-4">{getRiskBadge(sub.riskLevel)}</td>
                  <td className="py-3 px-4 text-foreground">{sub.assignedReviewer}</td>
                  <td className="py-3 px-4">{getStatusBadge(sub.status)}</td>
                  <td className="py-3 px-4 text-center">
                    <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
