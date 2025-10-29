"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export function IntegrationSettings() {
  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>TYLT API Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm font-medium text-green-400">Connected</p>
                <p className="text-xs text-green-400/70">Last sync: 2 minutes ago</p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="bg-transparent">
              Test Connection
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">API Endpoint</label>
            <Input value="https://api.tylt.io/v1" className="mt-1" disabled />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">API Key (Encrypted)</label>
            <div className="mt-1 flex gap-2">
              <Input value="sk_live_••••••••••••••••" disabled className="flex-1" />
              <Button variant="outline" size="sm" className="bg-transparent">
                Rotate
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-foreground">Rate Limit</p>
              <p className="text-2xl font-bold text-foreground mt-2">1000</p>
              <p className="text-xs text-muted-foreground">requests/minute</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Current Usage</p>
              <p className="text-2xl font-bold text-foreground mt-2">342</p>
              <p className="text-xs text-muted-foreground">34.2% of limit</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Webhook Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Webhook URL</label>
            <Input value="https://api.paytree.io/webhooks" className="mt-1" />
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Retry Logic</p>
              <p className="text-xs text-muted-foreground mt-1">Exponential backoff with max 5 retries</p>
            </div>
            <Badge>Enabled</Badge>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Signature Verification</p>
              <p className="text-xs text-muted-foreground mt-1">HMAC-SHA256 verification enabled</p>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
