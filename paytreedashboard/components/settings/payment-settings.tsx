"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save } from "lucide-react"

const cryptoOptions = [
  { id: "BTC", label: "Bitcoin", enabled: true },
  { id: "ETH", label: "Ethereum", enabled: true },
  { id: "USDT", label: "Tether", enabled: true },
  { id: "USDC", label: "USD Coin", enabled: true },
  { id: "SOL", label: "Solana", enabled: false },
]

export function PaymentSettings() {
  const [confirmations, setConfirmations] = useState("6")
  const [timeout, setTimeout] = useState("3600")
  const [autoRefund, setAutoRefund] = useState(true)

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Supported Cryptocurrencies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {cryptoOptions.map((crypto) => (
            <div key={crypto.id} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
              <Checkbox defaultChecked={crypto.enabled} />
              <span className="text-sm font-medium text-foreground flex-1">{crypto.label}</span>
              <span className="text-xs text-muted-foreground">{crypto.id}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Blockchain Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Network Type</label>
            <Select defaultValue="mainnet">
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mainnet">Mainnet</SelectItem>
                <SelectItem value="testnet">Testnet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Required Confirmations</label>
              <Input value={confirmations} onChange={(e) => setConfirmations(e.target.value)} className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Transaction Timeout (seconds)</label>
              <Input value={timeout} onChange={(e) => setTimeout(e.target.value)} className="mt-1" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Auto-Refund Failed Transactions</p>
              <p className="text-xs text-muted-foreground mt-1">Automatically refund if payment fails</p>
            </div>
            <Checkbox checked={autoRefund} onCheckedChange={setAutoRefund} />
          </div>

          <Button className="gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
