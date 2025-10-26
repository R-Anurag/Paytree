"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const databases = [
  {
    name: "Primary Database",
    type: "PostgreSQL",
    status: "healthy",
    connections: 245,
    maxConnections: 500,
    queryTime: "12ms",
    replicationLag: "0ms",
    diskUsage: "234GB / 500GB",
  },
  {
    name: "Read Replica 1",
    type: "PostgreSQL",
    status: "healthy",
    connections: 128,
    maxConnections: 500,
    queryTime: "14ms",
    replicationLag: "2ms",
    diskUsage: "234GB / 500GB",
  },
  {
    name: "Read Replica 2",
    type: "PostgreSQL",
    status: "healthy",
    connections: 156,
    maxConnections: 500,
    queryTime: "15ms",
    replicationLag: "1ms",
    diskUsage: "234GB / 500GB",
  },
  {
    name: "Cache Layer",
    type: "Redis",
    status: "healthy",
    connections: 89,
    maxConnections: 1000,
    queryTime: "2ms",
    replicationLag: "0ms",
    diskUsage: "12GB / 100GB",
  },
]

const statusColors = {
  healthy: "bg-green-500/10 text-green-700",
  warning: "bg-yellow-500/10 text-yellow-700",
  critical: "bg-red-500/10 text-red-700",
}

export function DatabaseHealth() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Database Instances</CardTitle>
          <CardDescription>Health and performance metrics for all database instances</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {databases.map((db, idx) => (
              <div key={idx} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{db.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{db.type}</p>
                  </div>
                  <Badge className={statusColors[db.status]}>{db.status}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Connections</p>
                    <p className="font-medium">
                      {db.connections} / {db.maxConnections}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Query Time</p>
                    <p className="font-medium">{db.queryTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Replication Lag</p>
                    <p className="font-medium">{db.replicationLag}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Disk Usage</p>
                    <p className="font-medium">{db.diskUsage}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    View Metrics
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Logs
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
