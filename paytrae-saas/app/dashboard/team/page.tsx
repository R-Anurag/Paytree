"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UserPlus, Trash2, Shield } from "lucide-react"
import { useState } from "react"

export default function TeamPage() {
  const [inviteEmail, setInviteEmail] = useState("")

  const teamMembers = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "Owner",
      joinedDate: "2025-01-15",
      avatar: "/diverse-group-avatars.png",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Editor",
      joinedDate: "2025-02-20",
      avatar: "/pandoran-bioluminescent-forest.png",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      role: "Viewer",
      joinedDate: "2025-03-10",
      avatar: "/diverse-group-avatars.png",
    },
  ]

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Inviting:", inviteEmail)
    setInviteEmail("")
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Team Management</h1>
        <p className="text-slate-400">Invite team members and manage permissions (Pro plan required)</p>
      </div>

      {/* Invite Section */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Invite Team Member</h2>
        <form onSubmit={handleInvite} className="flex gap-2">
          <Input
            type="email"
            placeholder="colleague@example.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 flex-1"
            required
          />
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
            <UserPlus className="w-4 h-4 mr-2" />
            Invite
          </Button>
        </form>
      </Card>

      {/* Team Members */}
      <Card className="bg-slate-800/50 border-slate-700 p-6">
        <h2 className="text-lg font-semibold mb-4">Team Members ({teamMembers.length})</h2>
        <div className="space-y-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img src={member.avatar || "/placeholder.svg"} alt={member.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-slate-400">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm font-semibold">{member.role}</span>
                  </div>
                  <p className="text-xs text-slate-400">Joined {member.joinedDate}</p>
                </div>

                {member.role !== "Owner" && (
                  <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-500/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Roles Info */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mt-6">
        <h3 className="font-semibold mb-4">Role Permissions</h3>
        <div className="space-y-3 text-sm">
          <div>
            <p className="font-semibold text-cyan-400">Owner</p>
            <p className="text-slate-400">Full access to all features and settings</p>
          </div>
          <div>
            <p className="font-semibold text-cyan-400">Editor</p>
            <p className="text-slate-400">Can edit links and customize pages</p>
          </div>
          <div>
            <p className="font-semibold text-cyan-400">Viewer</p>
            <p className="text-slate-400">Can only view analytics and reports</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
