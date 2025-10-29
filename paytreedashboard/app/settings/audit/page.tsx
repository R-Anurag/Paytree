"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AuditLogsPage() {
  const logs = [
    {
      id: "LOG-001",
      user: "admin@paytrae.com",
      action: "User Created",
      resource: "User: john@merchant.com",
      timestamp: "2024-03-19 14:30:00",
      status: "Success",
    },
    {
      id: "LOG-002",
      user: "admin@paytrae.com",
      action: "Settings Updated",
      resource: "Fee Configuration",
      timestamp: "2024-03-19 13:15:00",
      status: "Success",
    },
    {
      id: "LOG-003",
      user: "support@paytrae.com",
      action: "Merchant Suspended",
      resource: "Merchant: ANEESH TECH PVT LTD",
      timestamp: "2024-03-19 12:00:00",
      status: "Success",
    },
    {
      id: "LOG-004",
      user: "admin@paytrae.com",
      action: "API Key Regenerated",
      resource: "API Key: pk_live_****",
      timestamp: "2024-03-19 11:45:00",
      status: "Success",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Audit Logs</h1>
          <p className="text-muted-foreground mt-1">View system activity and administrative actions</p>
        </div>

        <div className="space-y-4">
          {logs.map((log) => (
            <Card key={log.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="grid grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">User</p>
                    <p className="text-sm font-medium text-foreground mt-1">{log.user}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Action</p>
                    <p className="text-sm font-medium text-foreground mt-1">{log.action}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Resource</p>
                    <p className="text-sm font-medium text-foreground mt-1">{log.resource}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Timestamp</p>
                    <p className="text-sm font-medium text-foreground mt-1">{log.timestamp}</p>
                  </div>
                  <div className="flex items-end">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{log.status}</Badge>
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
