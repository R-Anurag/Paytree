"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

const blockchains = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    status: "operational",
    nodeStatus: "connected",
    blockHeight: "834,521",
    networkCongestion: "low",
    avgConfirmationTime: "8 min",
    pendingTransactions: 1247,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    status: "operational",
    nodeStatus: "connected",
    blockHeight: "19,234,567",
    networkCongestion: "medium",
    avgConfirmationTime: "12 sec",
    pendingTransactions: 5432,
  },
  {
    symbol: "USDT",
    name: "Tether (Ethereum)",
    status: "operational",
    nodeStatus: "connected",
    blockHeight: "19,234,567",
    networkCongestion: "medium",
    avgConfirmationTime: "12 sec",
    pendingTransactions: 892,
  },
  {
    symbol: "USDC",
    name: "USD Coin (Ethereum)",
    status: "operational",
    nodeStatus: "connected",
    blockHeight: "19,234,567",
    networkCongestion: "low",
    avgConfirmationTime: "12 sec",
    pendingTransactions: 456,
  },
  {
    symbol: "SOL",
    name: "Solana",
    status: "operational",
    nodeStatus: "connected",
    blockHeight: "245,123,456",
    networkCongestion: "low",
    avgConfirmationTime: "400 ms",
    pendingTransactions: 234,
  },
]

const congestionColors = {
  low: "text-green-600",
  medium: "text-yellow-600",
  high: "text-red-600",
}

const congestionBg = {
  low: "bg-green-500/10",
  medium: "bg-yellow-500/10",
  high: "bg-red-500/10",
}

export function BlockchainStatus() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Blockchain Integration Status</CardTitle>
          <CardDescription>Real-time status of blockchain nodes and networks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blockchains.map((chain, idx) => (
              <div key={idx} className="p-4 rounded-lg border border-border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">{chain.symbol}</p>
                    <p className="text-xs text-muted-foreground">{chain.name}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <Badge className="bg-green-500/20 text-green-700 border-green-500/30 text-xs">{chain.status}</Badge>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Node Status</span>
                    <span className="font-medium">{chain.nodeStatus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Block Height</span>
                    <span className="font-medium">{chain.blockHeight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network Congestion</span>
                    <span className={`font-medium ${congestionColors[chain.networkCongestion]}`}>
                      {chain.networkCongestion}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avg Confirmation</span>
                    <span className="font-medium">{chain.avgConfirmationTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pending Txs</span>
                    <span className="font-medium">{chain.pendingTransactions.toLocaleString()}</span>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Test Connection
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
