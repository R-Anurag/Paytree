"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, Copy, Eye, EyeOff } from "lucide-react"
import { useState } from "react"

interface MerchantDetailPanelProps {
  merchantId: string
  onClose: () => void
}

export function MerchantDetailPanel({ merchantId, onClose }: MerchantDetailPanelProps) {
  const [showApiKey, setShowApiKey] = useState(false)

  // Mock merchant data
  const merchant = {
    id: merchantId,
  name: "ANEESH TECH PVT LTD",
    email: "contact@techstore.com",
    status: "active",
    kycStatus: "approved",
    businessType: "E-Commerce",
    registrationDate: "2024-01-15",
    volume: "$2.4M",
    monthlyVolume: "$450K",
    avgTransactionSize: "$1,950",
    settlementSchedule: "Daily",
    settlementMethod: "Bank Transfer",
    apiKey: "sk_live_51234567890abcdefghijklmnop",
    webhookUrl: "https://api.techstore.com/webhooks/pay-trae",
    rateLimit: "10,000 req/min",
    transactions: [
      
    ],
  }

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">{merchant.name}</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-4">
        {/* Status Section */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase">Status</p>
          <div className="flex gap-2">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">KYC Approved</Badge>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 pb-4 border-b border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase">Contact</p>
          <div className="space-y-1">
            <p className="text-sm text-foreground">{merchant.email}</p>
            <p className="text-sm text-muted-foreground">ID: {merchant.id}</p>
            <p className="text-sm text-muted-foreground">Joined: {merchant.registrationDate}</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="financial" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="api">API</TabsTrigger>
          </TabsList>

          <TabsContent value="financial" className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Total Volume</p>
              <p className="text-lg font-semibold text-foreground">{merchant.volume}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Monthly Volume</p>
              <p className="text-lg font-semibold text-foreground">{merchant.monthlyVolume}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg Transaction</p>
              <p className="text-lg font-semibold text-foreground">{merchant.avgTransactionSize}</p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Settlement</p>
              <p className="text-sm text-foreground">{merchant.settlementSchedule}</p>
              <p className="text-sm text-foreground">{merchant.settlementMethod}</p>
            </div>
          </TabsContent>

          <TabsContent value="api" className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">API Key</p>
              <div className="flex gap-2">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={merchant.apiKey}
                  readOnly
                  className="flex-1 px-2 py-1 bg-input border border-border rounded text-xs text-foreground"
                />
                <Button variant="ghost" size="sm" onClick={() => setShowApiKey(!showApiKey)} className="px-2">
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm" className="px-2">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Webhook URL</p>
              <p className="text-xs text-foreground break-all">{merchant.webhookUrl}</p>
            </div>
            <div>
            </div>
  
          </TabsContent>

          <TabsContent value="activity" className="space-y-2">
            {merchant.transactions.map((txn) => (
              <div
                key={txn.id}
                className="flex justify-between items-center p-2 bg-secondary/30 rounded border border-border/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{txn.id}</p>
                  <p className="text-xs text-muted-foreground">{txn.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{txn.amount}</p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">{txn.status}</Badge>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        {/* Quick Actions   merchant page details*/}
        <div className="pt-4 border-t border-border space-y-2">
          <Button variant="outline" size="sm" className="w-full bg-transparent">  
            View Full Report
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
