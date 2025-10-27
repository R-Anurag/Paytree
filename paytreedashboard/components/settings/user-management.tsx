"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Search, Edit2, Trash2 } from "lucide-react"

const mockUsers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@paytrae.com",
    role: "Admin",
    status: "active",
    lastLogin: "2 hours ago",
    joinDate: "Jan 15, 2024",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@paytrae.com",
    role: "Compliance Officer",
    status: "active",
    lastLogin: "30 minutes ago",
    joinDate: "Feb 1, 2024",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    email: "emma@paytrae.com",
    role: "Support Manager",
    status: "active",
    lastLogin: "1 day ago",
    joinDate: "Jan 20, 2024",
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james@paytrae.com",
    role: "Analyst",
    status: "inactive",
    lastLogin: "5 days ago",
    joinDate: "Mar 1, 2024",
  },
  {
    id: 5,
    name: "Lisa Park",
    email: "lisa@paytrae.com",
    role: "Developer",
    status: "active",
    lastLogin: "3 hours ago",
    joinDate: "Feb 10, 2024",
  },
]

const roleColors = {
  Admin: "bg-red-500/10 text-red-700",
  "Compliance Officer": "bg-blue-500/10 text-blue-700",
  "Support Manager": "bg-green-500/10 text-green-700",
  Analyst: "bg-purple-500/10 text-purple-700",
  Developer: "bg-orange-500/10 text-orange-700",
}

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <CardDescription>Manage admin dashboard access and permissions</CardDescription>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Role</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Login</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-medium">{user.name}</p>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                  <td className="py-3 px-4">
                    <Badge className={roleColors[user.role]}>{user.role}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={user.status === "active" ? "default" : "secondary"}>{user.status}</Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{user.lastLogin}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
