"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const activeSessions = [
  {
    id: 1,
    user: "Sarah Johnson",
    device: "MacBook Pro",
    browser: "Chrome",
    ipAddress: "192.168.1.100",
    location: "San Francisco, CA",
    lastActive: "2 minutes ago",
    loginTime: "Jan 25, 2024 - 09:30 AM",
    status: "active",
  },
  {
    id: 2,
    user: "Sarah Johnson",
    device: "iPhone 14",
    browser: "Safari",
    ipAddress: "203.0.113.45",
    location: "San Francisco, CA",
    lastActive: "1 hour ago",
    loginTime: "Jan 25, 2024 - 08:15 AM",
    status: "active",
  },
  {
    id: 3,
    user: "Michael Chen",
    device: "Windows PC",
    browser: "Firefox",
    ipAddress: "198.51.100.89",
    location: "New York, NY",
    lastActive: "30 minutes ago",
    loginTime: "Jan 25, 2024 - 10:00 AM",
    status: "active",
  },
  {
    id: 4,
    user: "Emma Rodriguez",
    device: "iPad",
    browser: "Safari",
    ipAddress: "192.0.2.50",
    location: "Los Angeles, CA",
    lastActive: "3 days ago",
    loginTime: "Jan 22, 2024 - 02:30 PM",
    status: "idle",
  },
]

export function SessionManagement() {
  const [sessions, setSessions] = useState(activeSessions)

  const terminateSession = (id: number) => {
    setSessions(sessions.filter((s) => s.id !== id))
  }

  const terminateAllSessions = () => {
    setSessions([])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Sessions</CardTitle>
        <CardDescription>Monitor and manage user sessions across devices</CardDescription>
        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="sm">
            Refresh
          </Button>
          <Button variant="destructive" size="sm" onClick={terminateAllSessions}>
            Terminate All Sessions
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No active sessions</div>
          ) : (
            sessions.map((session) => (
              <div key={session.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium">{session.user}</p>
                      <Badge variant={session.status === "active" ? "default" : "secondary"}>{session.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Device:</span> {session.device}
                      </div>
                      <div>
                        <span className="font-medium">Browser:</span> {session.browser}
                      </div>
                      <div>
                        <span className="font-medium">IP:</span> {session.ipAddress}
                      </div>
                      <div>
                        <span className="font-medium">Location:</span> {session.location}
                      </div>
                      <div>
                        <span className="font-medium">Login:</span> {session.loginTime}
                      </div>
                      <div>
                        <span className="font-medium">Last Active:</span> {session.lastActive}
                      </div>
                    </div>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => terminateSession(session.id)}>
                    Terminate
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
