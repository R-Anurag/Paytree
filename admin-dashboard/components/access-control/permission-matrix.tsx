"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const roles = ["Admin", "Compliance Officer", "Support Manager", "Analyst", "Developer"]

const permissions = [
  { id: 1, name: "View Dashboard", category: "Dashboard" },
  { id: 2, name: "View Analytics", category: "Dashboard" },
  { id: 3, name: "Export Reports", category: "Dashboard" },
  { id: 4, name: "Manage Users", category: "User Management" },
  { id: 5, name: "Create Roles", category: "User Management" },
  { id: 6, name: "Delete Users", category: "User Management" },
  { id: 7, name: "View Merchants", category: "Merchant Management" },
  { id: 8, name: "Approve Merchants", category: "Merchant Management" },
  { id: 9, name: "Suspend Merchants", category: "Merchant Management" },
  { id: 10, name: "View Transactions", category: "Transaction Management" },
  { id: 11, name: "Refund Transactions", category: "Transaction Management" },
  { id: 12, name: "View Compliance", category: "Compliance" },
  { id: 13, name: "Approve KYC", category: "Compliance" },
  { id: 14, name: "Generate Reports", category: "Compliance" },
  { id: 15, name: "Manage API Keys", category: "Developer" },
  { id: 16, name: "Configure Webhooks", category: "Developer" },
  { id: 17, name: "Access Audit Logs", category: "Security" },
  { id: 18, name: "Manage Settings", category: "Security" },
]

const permissionMatrix: Record<string, Record<number, boolean>> = {
  Admin: {
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
    7: true,
    8: true,
    9: true,
    10: true,
    11: true,
    12: true,
    13: true,
    14: true,
    15: true,
    16: true,
    17: true,
    18: true,
  },
  "Compliance Officer": {
    1: true,
    2: true,
    3: true,
    4: false,
    5: false,
    6: false,
    7: true,
    8: true,
    9: false,
    10: true,
    11: false,
    12: true,
    13: true,
    14: true,
    15: false,
    16: false,
    17: true,
    18: false,
  },
  "Support Manager": {
    1: true,
    2: true,
    3: true,
    4: false,
    5: false,
    6: false,
    7: true,
    8: false,
    9: false,
    10: true,
    11: true,
    12: false,
    13: false,
    14: false,
    15: false,
    16: false,
    17: false,
    18: false,
  },
  Analyst: {
    1: true,
    2: true,
    3: true,
    4: false,
    5: false,
    6: false,
    7: true,
    8: false,
    9: false,
    10: true,
    11: false,
    12: true,
    13: false,
    14: true,
    15: false,
    16: false,
    17: false,
    18: false,
  },
  Developer: {
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
    8: false,
    9: false,
    10: false,
    11: false,
    12: false,
    13: false,
    14: false,
    15: true,
    16: true,
    17: false,
    18: false,
  },
}

export function PermissionMatrix() {
  const [editingRole, setEditingRole] = useState<string | null>(null)
  const [matrix, setMatrix] = useState(permissionMatrix)

  const togglePermission = (role: string, permissionId: number) => {
    setMatrix((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [permissionId]: !prev[role][permissionId],
      },
    }))
  }

  const categories = Array.from(new Set(permissions.map((p) => p.category)))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Permission Matrix</CardTitle>
        <CardDescription>Define which permissions each role has access to</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Permission</th>
                {roles.map((role) => (
                  <th key={role} className="text-center py-3 px-4 font-medium text-muted-foreground">
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => [
                <tr key={`category-${category}`} className="bg-muted/30">
                  <td colSpan={roles.length + 1} className="py-2 px-4 font-semibold text-sm">
                    {category}
                  </td>
                </tr>,
                ...permissions
                  .filter((p) => p.category === category)
                  .map((permission) => (
                    <tr key={permission.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">{permission.name}</td>
                      {roles.map((role) => (
                        <td key={`${role}-${permission.id}`} className="text-center py-3 px-4">
                          <input
                            type="checkbox"
                            checked={matrix[role]?.[permission.id] || false}
                            onChange={() => togglePermission(role, permission.id)}
                            disabled={editingRole !== null && editingRole !== role}
                            className="h-4 w-4 rounded cursor-pointer"
                          />
                        </td>
                      ))}
                    </tr>
                  )),
              ])}
            </tbody>
          </table>
        </div>
        <div className="flex gap-2 mt-6">
          <Button>Save Changes</Button>
          <Button variant="outline">Reset to Default</Button>
        </div>
      </CardContent>
    </Card>
  )
}
