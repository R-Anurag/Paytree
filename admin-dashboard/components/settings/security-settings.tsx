"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save } from "lucide-react"

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Authentication & Access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Require 2FA for Admins</p>
              <p className="text-xs text-muted-foreground mt-1">Enforce two-factor authentication</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Session Timeout (minutes)</label>
            <Input type="number" defaultValue="30" className="mt-1 w-32" />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Password Complexity</label>
            <Select defaultValue="strong">
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weak">Weak</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="strong">Strong</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Max Login Attempts</label>
            <Input type="number" defaultValue="5" className="mt-1 w-32" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>IP Whitelist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
              <span className="text-sm text-foreground">192.168.1.0/24</span>
              <Button variant="ghost" size="sm">
                Remove
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
              <span className="text-sm text-foreground">10.0.0.0/8</span>
              <Button variant="ghost" size="sm">
                Remove
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Input placeholder="Add IP address or CIDR range" className="flex-1" />
            <Button>Add</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>API Key Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">API Key Rotation</p>
              <p className="text-xs text-muted-foreground mt-1">Rotate keys every 90 days</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Save Security Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
