"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Plus, Eye, EyeOff } from "lucide-react"

const apiKeys = [
  {
    id: 1,
    name: "Production API Key",
    key: "pk_live_51234567890abcdef",
    maskedKey: "pk_live_••••••••••••••••",
    createdBy: "Sarah Johnson",
    createdDate: "Jan 10, 2024",
    lastUsed: "2 minutes ago",
    permissions: ["read", "write"],
    status: "active",
  },
  {
    id: 2,
    name: "Development API Key",
    key: "pk_test_98765432109fedcba",
    maskedKey: "pk_test_••••••••••••••••",
    createdBy: "Lisa Park",
    createdDate: "Jan 15, 2024",
    lastUsed: "1 hour ago",
    permissions: ["read", "write"],
    status: "active",
  },
  {
    id: 3,
    name: "Webhook Integration",
    key: "pk_webhook_abcdef1234567890",
    maskedKey: "pk_webhook_••••••••••••••••",
    createdBy: "Michael Chen",
    createdDate: "Dec 20, 2023",
    lastUsed: "Never",
    permissions: ["read"],
    status: "inactive",
  },
]

export function ApiKeyManagement() {
  const [keys, setKeys] = useState(apiKeys)
  const [showNewKeyForm, setShowNewKeyForm] = useState(false)
  const [newKeyName, setNewKeyName] = useState("")
  const [revealedKeys, setRevealedKeys] = useState<number[]>([])

  const toggleRevealKey = (id: number) => {
    setRevealedKeys((prev) => (prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id]))
  }

  const revokeKey = (id: number) => {
    setKeys(keys.filter((k) => k.id !== id))
  }

  const createNewKey = () => {
    if (newKeyName.trim()) {
      const newKey = {
        id: keys.length + 1,
        name: newKeyName,
        key: `pk_live_${Math.random().toString(36).substring(2, 18)}`,
        maskedKey: `pk_live_••••••••••••••••`,
        createdBy: "Current User",
        createdDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        lastUsed: "Never",
        permissions: ["read", "write"],
        status: "active",
      }
      setKeys([...keys, newKey])
      setNewKeyName("")
      setShowNewKeyForm(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Keys</CardTitle>
        <CardDescription>Manage API keys for integrations and webhooks</CardDescription>
        <Button className="mt-4" onClick={() => setShowNewKeyForm(!showNewKeyForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Create New Key
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {showNewKeyForm && (
            <div className="p-4 border border-border rounded-lg bg-muted/30 space-y-3">
              <div>
                <label className="text-sm font-medium">Key Name</label>
                <Input
                  placeholder="e.g., Production API Key"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={createNewKey}>
                  Create Key
                </Button>
                <Button size="sm" variant="outline" onClick={() => setShowNewKeyForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {keys.map((apiKey) => (
            <div key={apiKey.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-medium">{apiKey.name}</p>
                    <Badge variant={apiKey.status === "active" ? "default" : "secondary"}>{apiKey.status}</Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <code className="bg-muted px-2 py-1 rounded font-mono text-xs">
                        {revealedKeys.includes(apiKey.id) ? apiKey.key : apiKey.maskedKey}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => toggleRevealKey(apiKey.id)}
                      >
                        {revealedKeys.includes(apiKey.id) ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="font-medium">Created by:</span> {apiKey.createdBy}
                      </div>
                      <div>
                        <span className="font-medium">Created:</span> {apiKey.createdDate}
                      </div>
                      <div>
                        <span className="font-medium">Last Used:</span> {apiKey.lastUsed}
                      </div>
                      <div>
                        <span className="font-medium">Permissions:</span> {apiKey.permissions.join(", ")}
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="destructive" size="sm" onClick={() => revokeKey(apiKey.id)}>
                  Revoke
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
