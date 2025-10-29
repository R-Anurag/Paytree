"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function MyTicketsPage() {
  const tickets = [
    { id: "TKT-001", subject: "API Integration Issue", status: "Open", priority: "High", created: "2024-03-18" },
    { id: "TKT-002", subject: "Settlement Delay", status: "In Progress", priority: "Medium", created: "2024-03-17" },
    { id: "TKT-003", subject: "Documentation Request", status: "Resolved", priority: "Low", created: "2024-03-15" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Support Tickets</h1>
          <p className="text-muted-foreground mt-1">View and manage your support tickets</p>
        </div>

        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{ticket.subject}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Ticket ID: {ticket.id} • Created: {ticket.created}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        ticket.priority === "High"
                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                          : ticket.priority === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                            : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                      }
                    >
                      {ticket.priority}
                    </Badge>
                    <Badge
                      className={
                        ticket.status === "Open"
                          ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                          : ticket.status === "In Progress"
                            ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                            : "bg-green-500/20 text-green-400 border-green-500/30"
                      }
                    >
                      {ticket.status}
                    </Badge>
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
