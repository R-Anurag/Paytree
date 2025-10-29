"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const whitelistedIps = [
  {
    id: 1,
    ip: "192.168.1.100",
    description: "Office Network",
    addedBy: "Sarah Johnson",
    addedDate: "Jan 10, 2024",
    status: "active",
  },
  {
    id: 2,
    ip: "203.0.113.45",
    description: "VPN - San Francisco",
    addedBy: "Michael Chen",
    addedDate: "Jan 15, 2024",
    status: "active",
  },
  {
    id: 3,
    ip: "198.51.100.89",
    description: "Remote Office - New York",
    addedBy: "Emma Rodriguez",
    addedDate: "Jan 20, 2024",
    status: "active",
  },
  {
    id: 4,
    ip: "192.0.2.50",
    description: "Backup Server",
    addedBy: "Lisa Park",
    addedDate: "Dec 28, 2023",
    status: "inactive",
  },
]

export function IpWhitelist() {
  const [ips, setIps] = useState(whitelistedIps)
  const [showForm, setShowForm] = useState(false)
  const [newIp, setNewIp] = useState("")
  const [newDescription, setNewDescription] = useState("")

  const addIp = () => {
    if (newIp.trim() && newDescription.trim()) {
      const ip = {
        id: ips.length + 1,
        ip: newIp,
        description: newDescription,
        addedBy: "Current User",
        addedDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        status: "active",
      }
      setIps([...ips, ip])
      setNewIp("")
      setNewDescription("")
      setShowForm(false)
    }
  }

  const removeIp = (id: number) => {
    setIps(ips.filter((ip) => ip.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>IP Whitelist</CardTitle>
        <CardDescription>Restrict access to specific IP addresses for enhanced security</CardDescription>
        <Button className="mt-4" onClick={() => setShowForm(!showForm)}>
          + Add IP Address
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {showForm && (
            <div className="p-4 border border-border rounded-lg bg-muted/30 space-y-3">
              <div>
                <label className="text-sm font-medium">IP Address</label>
                <Input
                  placeholder="e.g., 192.168.1.100"
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Input
                  placeholder="e.g., Office Network"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={addIp}>
                  Add IP
                </Button>
                <Button size="sm" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {ips.map((ipEntry) => (
            <div key={ipEntry.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <code className="bg-muted px-2 py-1 rounded font-mono text-sm">{ipEntry.ip}</code>
                    <Badge variant={ipEntry.status === "active" ? "default" : "secondary"}>{ipEntry.status}</Badge>
                  </div>
                  <p className="text-sm font-medium mb-1">{ipEntry.description}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>
                      <span className="font-medium">Added by:</span> {ipEntry.addedBy}
                    </div>
                    <div>
                      <span className="font-medium">Added:</span> {ipEntry.addedDate}
                    </div>
                  </div>
                </div>
                <Button variant="destructive" size="sm" onClick={() => removeIp(ipEntry.id)}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
