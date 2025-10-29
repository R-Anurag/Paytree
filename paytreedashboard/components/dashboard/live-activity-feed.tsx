"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

interface Transaction {
  id: string
  merchant: string
  amount: string
  crypto: string
  status: "completed" | "pending" | "failed"
  timestamp: string
}

const mockTransactions: Transaction[] = [
  {
    id: "ANEESH-001",
    merchant: "ANEESH TECH PVT LTD",
    amount: "$2,450.00",
    crypto: "BTC",
    status: "completed",
    timestamp: "2 seconds ago",
  },
  {
    id: "TXN-002",
    merchant: "Digital Services Ltd",
    amount: "$1,200.50",
    crypto: "ETH",
    status: "completed",
    timestamp: "15 seconds ago",
  },
  {
    id: "TXN-003",
    merchant: "Global Payments Co",
    amount: "$5,800.00",
    crypto: "USDT",
    status: "pending",
    timestamp: "45 seconds ago",
  },
  {
    id: "TXN-004",
    merchant: "E-Commerce Plus",
    amount: "$890.25",
    crypto: "BTC",
    status: "completed",
    timestamp: "1 minute ago",
  },
  {
    id: "TXN-005",
    merchant: "Retail Solutions",
    amount: "$3,200.00",
    crypto: "ETH",
    status: "failed",
    timestamp: "2 minutes ago",
  },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "completed":
      return <CheckCircle className="w-5 h-5 text-green-500" />
    case "pending":
      return <Clock className="w-5 h-5 text-yellow-500" />
    case "failed":
      return <AlertCircle className="w-5 h-5 text-red-500" />
    default:
      return null
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "completed":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>
    case "pending":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    case "failed":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Failed</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

export function LiveActivityFeed() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Live Transaction Feed</CardTitle>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockTransactions.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border/50 hover:border-border transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                {getStatusIcon(txn.status)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{txn.merchant}</p>
                  <p className="text-xs text-muted-foreground">{txn.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{txn.amount}</p>
                  <p className="text-xs text-muted-foreground">{txn.crypto}</p>
                </div>
                {getStatusBadge(txn.status)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors">
            View All Transactions
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
