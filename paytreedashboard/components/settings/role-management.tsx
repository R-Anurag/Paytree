"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Plus } from "lucide-react"

const roles = [
  {
    id: 1,
    name: "Admin",
    description: "Full platform access and control",
    users: 2,
    permissions: [
      "View all data",
      "Manage users",
      "Configure settings",
      "Approve settlements",
      "Review compliance",
      "Access audit logs",
    ],
  },
  {
    id: 2,
    name: "Compliance Officer",
    description: "KYC and compliance management",
    users: 3,
    permissions: ["Review KYC documents", "Monitor AML alerts", "Generate compliance reports", "Approve merchants"],
  },
  {
    id: 3,
    name: "Support Manager",
    description: "Customer support operations",
    users: 5,
    permissions: ["Manage support tickets", "View merchant data", "Process refunds", "View analytics"],
  },
  {
    id: 4,
    name: "Analyst",
    description: "Analytics and reporting",
    users: 4,
    permissions: ["View analytics", "Generate reports", "Export data", "View merchant metrics"],
  },
  {
    id: 5,
    name: "Developer",
    description: "API and integration management",
    users: 3,
    permissions: ["Manage API keys", "View integration logs", "Configure webhooks", "Access documentation"],
  },
]

export function RoleManagement() {
  const [expandedRole, setExpandedRole] = useState(null)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Roles & Permissions</h3>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Role
        </Button>
      </div>

      <div className="grid gap-4">
        {roles.map((role) => (
          <Card key={role.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
            <CardHeader onClick={() => setExpandedRole(expandedRole === role.id ? null : role.id)} className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{role.name}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </div>
                <Badge variant="secondary">{role.users} users</Badge>
              </div>
            </CardHeader>

            {expandedRole === role.id && (
              <CardContent className="space-y-4 border-t pt-4">
                <div>
                  <h4 className="font-semibold mb-3">Permissions</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {role.permissions.map((permission, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input type="checkbox" checked readOnly className="h-4 w-4 rounded" />
                        <span className="text-sm">{permission}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Edit Role
                  </Button>
                  <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700 bg-transparent">
                    Delete Role
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
