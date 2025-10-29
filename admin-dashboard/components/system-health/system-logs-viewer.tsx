"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Download, RefreshCw } from "lucide-react"

const logs = [
  {
    timestamp: "2024-10-25 14:32:45",
    level: "info",
    service: "api-server",
    message: "Payment processed successfully",
    details: "Transaction ID: TXN-2024-001234",
  },
  {
    timestamp: "2024-10-25 14:32:38",
    level: "info",
    service: "webhook-service",
    message: "Webhook delivered",
    details: "Merchant ID: MER-5678, Event: payment.completed",
  },
  {
    timestamp: "2024-10-25 14:32:25",
    level: "warning",
    service: "database",
    message: "High query latency detected",
    details: "Query time: 245ms, Expected: <100ms",
  },
  {
    timestamp: "2024-10-25 14:32:10",
    level: "error",
    service: "blockchain-node",
    message: "Failed to connect to Ethereum node",
    details: "Connection timeout after 30s",
  },
  {
    timestamp: "2024-10-25 14:31:55",
    level: "info",
    service: "kyc-service",
    message: "KYC verification completed",
    details: "User ID: USR-9012, Status: approved",
  },
  {
    timestamp: "2024-10-25 14:31:42",
    level: "warning",
    service: "email-service",
    message: "Email delivery delayed",
    details: "Queue size: 1,245 messages",
  },
  {
    timestamp: "2024-10-25 14:31:30",
    level: "info",
    service: "api-server",
    message: "Settlement batch processed",
    details: "Processed 523 settlements, Total: $1,234,567.89",
  },
  {
    timestamp: "2024-10-25 14:31:15",
    level: "error",
    service: "aml-service",
    message: "AML check failed",
    details: "High-risk transaction detected, Manual review required",
  },
]

const levelConfig = {
  info: {
    badge: "bg-blue-500/20 text-blue-700 border-blue-500/30",
    text: "text-blue-600",
  },
  warning: {
    badge: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30",
    text: "text-yellow-600",
  },
  error: {
    badge: "bg-red-500/20 text-red-700 border-red-500/30",
    text: "text-red-600",
  },
  debug: {
    badge: "bg-gray-500/20 text-gray-700 border-gray-500/30",
    text: "text-gray-600",
  },
}

export function SystemLogsViewer() {
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [autoRefresh, setAutoRefresh] = useState(true)

  const filteredLogs = logs.filter((log) => {
    const levelMatch = selectedLevel === "all" || log.level === selectedLevel
    const searchMatch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase())
    return levelMatch && searchMatch
  })

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>System Logs</CardTitle>
          <CardDescription>Real-time system logs with filtering and search</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={autoRefresh ? "bg-blue-500/10" : ""}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                {autoRefresh ? "Auto-refresh" : "Paused"}
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filter by level:</span>
            <ToggleGroup type="single" value={selectedLevel} onValueChange={setSelectedLevel}>
              <ToggleGroupItem value="all" aria-label="All">
                All
              </ToggleGroupItem>
              <ToggleGroupItem value="info" aria-label="Info">
                Info
              </ToggleGroupItem>
              <ToggleGroupItem value="warning" aria-label="Warning">
                Warning
              </ToggleGroupItem>
              <ToggleGroupItem value="error" aria-label="Error">
                Error
              </ToggleGroupItem>
              <ToggleGroupItem value="debug" aria-label="Debug">
                Debug
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredLogs.map((log, idx) => (
              <div
                key={idx}
                className="p-3 border border-border rounded-lg bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 flex-1">
                    <Badge className={levelConfig[log.level].badge}>{log.level}</Badge>
                    <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                    <span className="text-xs font-medium text-muted-foreground">{log.service}</span>
                  </div>
                </div>
                <p className="text-sm font-medium mb-1">{log.message}</p>
                <p className="text-xs text-muted-foreground">{log.details}</p>
              </div>
            ))}
          </div>

          <div className="text-xs text-muted-foreground text-center py-2">
            Showing {filteredLogs.length} of {logs.length} logs
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
