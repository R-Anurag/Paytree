"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PermissionMatrix } from "@/components/access-control/permission-matrix"
import { SessionManagement } from "@/components/access-control/session-management"
import { ApiKeyManagement } from "@/components/access-control/api-key-management"
import { IpWhitelist } from "@/components/access-control/ip-whitelist"

export default function AccessControlPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Access Control</h1>
          <p className="text-muted-foreground mt-1">Manage permissions, sessions, API keys, and security settings</p>
        </div>

        <Tabs defaultValue="permissions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="permissions">Permission Matrix</TabsTrigger>
            <TabsTrigger value="sessions">Active Sessions</TabsTrigger>
            <TabsTrigger value="api-keys">API Keys</TabsTrigger>
            <TabsTrigger value="ip-whitelist">IP Whitelist</TabsTrigger>
          </TabsList>

          <TabsContent value="permissions">
            <PermissionMatrix />
          </TabsContent>

          <TabsContent value="sessions">
            <SessionManagement />
          </TabsContent>

          <TabsContent value="api-keys">
            <ApiKeyManagement />
          </TabsContent>

          <TabsContent value="ip-whitelist">
            <IpWhitelist />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
