"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Search } from "lucide-react"

const auditLogs = [
  {
    id: 1,
    user: "Sarah Johnson",
    action: "Approved merchant settlement",
    target: "TechCorp Inc",
    timestamp: "2 hours ago",
    status: "success",
    details: "Settlement of $485,200 approved",
  },
  {
    id: 2,
    user: "Michael Chen",
    action: "Rejected KYC document",
    target: "RetailHub",
    timestamp: "4 hours ago",
    status: "warning",
    details: "Document quality insufficient",
  },
  {
    id: 3,
    user: "Emma Rodriguez",
    action: "Processed refund",
    target: "Transaction TXN-12345",
    timestamp: "6 hours ago",
    status: "success",
    details: "Refund of $1,250 processed",
  },
  {
    id: 4,
    user: "Lisa Park",
    action: "Regenerated API key",
    target: "SaaS Platform",
    timestamp: "1 day ago",
    status: "info",
    details: "New API key generated",
  },
  {
    id: 5,
    user: "Sarah Johnson",
    action: "Updated system settings",
    target: "Platform Configuration",
    timestamp: "2 days ago",
    status: "info",
    details: "Fee structure updated",
  },
]

const statusColors = {
  success: "bg-green-500/10 text-green-700",
  warning: "bg-orange-500/10 text-orange-700",
  error: "bg-red-500/10 text-red-700",
  info: "bg-blue-500/10 text-blue-700",
}

export function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = auditLogs.filter(
    (log) =>
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.target.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Logs</CardTitle>
        <CardDescription>Track all administrative actions and changes</CardDescription>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filtered.map((log) => (
            <div key={log.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{log.user}</p>
                    <Badge className={statusColors[log.status]}>{log.action}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{log.target}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{log.timestamp}</span>
              </div>
              <p className="text-sm text-muted-foreground">{log.details}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
