"use client"

import { Badge } from "@/components/ui/badge"
import { Clock, AlertCircle } from "lucide-react"

const mockTickets = [
  {
    id: "TKT-001",
    subject: "API Integration Issue",
    merchant: "TechCorp Inc",
    priority: "high",
    status: "open",
    created: "2 hours ago",
    slaStatus: "at-risk",
    responseTime: "1.5h",
  },
  {
    id: "TKT-002",
    subject: "Settlement Delay",
    merchant: "RetailHub",
    priority: "critical",
    status: "in-progress",
    created: "4 hours ago",
    slaStatus: "breached",
    responseTime: "3.2h",
  },
  {
    id: "TKT-003",
    subject: "Webhook Configuration",
    merchant: "SaaS Platform",
    priority: "medium",
    status: "waiting",
    created: "1 day ago",
    slaStatus: "on-track",
    responseTime: "0.8h",
  },
  {
    id: "TKT-004",
    subject: "Refund Processing",
    merchant: "E-Commerce Store",
    priority: "high",
    status: "open",
    created: "3 hours ago",
    slaStatus: "at-risk",
    responseTime: "2.1h",
  },
  {
    id: "TKT-005",
    subject: "Dashboard Access",
    merchant: "FinTech Startup",
    priority: "low",
    status: "resolved",
    created: "5 hours ago",
    slaStatus: "on-track",
    responseTime: "0.5h",
  },
]

const priorityColors = {
  critical: "bg-red-500/10 text-red-700 border-red-200",
  high: "bg-orange-500/10 text-orange-700 border-orange-200",
  medium: "bg-yellow-500/10 text-yellow-700 border-yellow-200",
  low: "bg-blue-500/10 text-blue-700 border-blue-200",
}

const statusColors = {
  open: "bg-blue-500/10 text-blue-700",
  "in-progress": "bg-purple-500/10 text-purple-700",
  waiting: "bg-gray-500/10 text-gray-700",
  resolved: "bg-green-500/10 text-green-700",
}

export function TicketList({ onSelectTicket, selectedTicket }) {
  return (
    <div className="space-y-2">
      {mockTickets.map((ticket) => (
        <button
          key={ticket.id}
          onClick={() => onSelectTicket(ticket)}
          className={`w-full text-left p-4 rounded-lg border transition-colors ${
            selectedTicket?.id === ticket.id ? "bg-accent border-primary" : "bg-background border-border hover:bg-muted"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-sm font-semibold text-muted-foreground">{ticket.id}</span>
                <Badge variant="outline" className={statusColors[ticket.status]}>
                  {ticket.status}
                </Badge>
                <Badge variant="outline" className={priorityColors[ticket.priority]}>
                  {ticket.priority}
                </Badge>
              </div>
              <p className="font-medium text-foreground truncate">{ticket.subject}</p>
              <p className="text-sm text-muted-foreground">{ticket.merchant}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              {ticket.slaStatus === "breached" && (
                <div className="flex items-center gap-1 text-red-600 text-xs font-medium">
                  <AlertCircle className="h-3 w-3" />
                  SLA Breached
                </div>
              )}
              {ticket.slaStatus === "at-risk" && (
                <div className="flex items-center gap-1 text-orange-600 text-xs font-medium">
                  <Clock className="h-3 w-3" />
                  At Risk
                </div>
              )}
              <span className="text-xs text-muted-foreground">{ticket.created}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
