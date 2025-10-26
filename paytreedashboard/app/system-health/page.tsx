"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResourceMonitor } from "@/components/system-health/resource-monitor"
import { DatabaseHealth } from "@/components/system-health/database-health"
import { PerformanceMetrics } from "@/components/system-health/performance-metrics"
import { ServiceDependencies } from "@/components/system-health/service-dependencies"
import { SystemStatusDashboard } from "@/components/system-health/system-status-dashboard"
import { BlockchainStatus } from "@/components/system-health/blockchain-status"
import { ApiHealthDetails } from "@/components/system-health/api-health-details"
import { SystemLogsViewer } from "@/components/system-health/system-logs-viewer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function SystemHealthPage() {
  const healthScore = 94
  const healthStatus = healthScore >= 90 ? "Healthy" : healthScore >= 70 ? "Degraded" : "Critical"
  const healthColor = healthScore >= 90 ? "text-green-600" : healthScore >= 70 ? "text-yellow-600" : "text-red-600"

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">System Health</h1>
            <p className="text-muted-foreground">
              Real-time system resources, database health, and performance metrics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Overall Health Score</p>
              <p className={`text-3xl font-bold ${healthColor}`}>{healthScore}%</p>
            </div>
            <Badge
              className={`${healthScore >= 90 ? "bg-green-500/20 text-green-700 border-green-500/30" : "bg-yellow-500/20 text-yellow-700 border-yellow-500/30"}`}
            >
              {healthStatus}
            </Badge>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">System Health</span>
                <span className="text-sm text-muted-foreground">{healthScore}%</span>
              </div>
              <Progress value={healthScore} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-5">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">CPU Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34%</div>
              <p className="text-xs text-green-600 mt-1">Normal</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Memory Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">62%</div>
              <p className="text-xs text-green-600 mt-1">Normal</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Disk Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45%</div>
              <p className="text-xs text-green-600 mt-1">Normal</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Network I/O</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.3GB</div>
              <p className="text-xs text-green-600 mt-1">Per hour</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Connections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-green-600 mt-1">Stable</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
            <TabsTrigger value="api">API Health</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
            <TabsTrigger value="dependencies">Dependencies</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <SystemStatusDashboard />
            <BlockchainStatus />
          </TabsContent>

          <TabsContent value="resources">
            <ResourceMonitor />
          </TabsContent>

          <TabsContent value="database">
            <DatabaseHealth />
          </TabsContent>

          <TabsContent value="performance">
            <PerformanceMetrics />
          </TabsContent>

          <TabsContent value="blockchain">
            <BlockchainStatus />
          </TabsContent>

          <TabsContent value="api">
            <ApiHealthDetails />
          </TabsContent>

          <TabsContent value="logs">
            <SystemLogsViewer />
          </TabsContent>

          <TabsContent value="dependencies">
            <ServiceDependencies />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
