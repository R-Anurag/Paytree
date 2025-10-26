"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Download } from "lucide-react"

interface Transaction {
  id: string
  timestamp: string
  merchant: string
  customerId: string
  amount: string
  currency: string
  crypto: string
  status: "completed" | "pending" | "failed" | "refunded"
  blockchainStatus: string
  networkFee: string
}

const mockTransactions: Transaction[] = [
  {
    id: "TXN-10001",
    timestamp: "2024-03-20 14:32:15",
    merchant: "TechStore Inc",
    customerId: "CUST-***2847",
    amount: "$2,450.00",
    currency: "USD",
    crypto: "BTC",
    status: "completed",
    blockchainStatus: "6 confirmations",
    networkFee: "$12.50",
  },
  {
    id: "TXN-10002",
    timestamp: "2024-03-20 14:28:42",
    merchant: "Digital Services Ltd",
    customerId: "CUST-***5621",
    amount: "$1,200.50",
    currency: "USD",
    crypto: "ETH",
    status: "completed",
    blockchainStatus: "12 confirmations",
    networkFee: "$8.75",
  },
  {
    id: "TXN-10003",
    timestamp: "2024-03-20 14:15:08",
    merchant: "Global Payments Co",
    customerId: "CUST-***9834",
    amount: "$5,800.00",
    currency: "USD",
    crypto: "USDT",
    status: "pending",
    blockchainStatus: "2 confirmations",
    networkFee: "$2.00",
  },
  {
    id: "TXN-10004",
    timestamp: "2024-03-20 13:45:22",
    merchant: "E-Commerce Plus",
    customerId: "CUST-***1234",
    amount: "$890.25",
    currency: "USD",
    crypto: "BTC",
    status: "completed",
    blockchainStatus: "8 confirmations",
    networkFee: "$15.00",
  },
  {
    id: "TXN-10005",
    timestamp: "2024-03-20 13:22:10",
    merchant: "Retail Solutions",
    customerId: "CUST-***7654",
    amount: "$3,200.00",
    currency: "USD",
    crypto: "ETH",
    status: "failed",
    blockchainStatus: "Failed",
    networkFee: "$0.00",
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "completed":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>
    case "pending":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    case "failed":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Failed</Badge>
    case "refunded":
      return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Refunded</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

function getCryptoSymbol(crypto: string) {
  switch (crypto) {
    case "BTC":
      return "₿"
    case "ETH":
      return "Ξ"
    case "USDT":
      return "₮"
    default:
      return "◆"
  }
}

export function TransactionTable({ onSelectTransaction }: { onSelectTransaction: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredTransactions = mockTransactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.customerId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || txn.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Transaction Monitoring</CardTitle>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex gap-2 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by ID, merchant, or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Status Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={statusFilter === null ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter(null)}
            className={statusFilter === null ? "" : "bg-transparent"}
          >
            All
          </Button>
          {["completed", "pending", "failed", "refunded"].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className={statusFilter === status ? "" : "bg-transparent"}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Transaction ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Timestamp</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Amount</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Crypto</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Blockchain</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => onSelectTransaction(txn.id)}
                >
                  <td className="py-3 px-4 font-mono text-primary">{txn.id}</td>
                  <td className="py-3 px-4 text-muted-foreground">{txn.timestamp}</td>
                  <td className="py-3 px-4 text-foreground">{txn.merchant}</td>
                  <td className="py-3 px-4 text-muted-foreground">{txn.customerId}</td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">{txn.amount}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-mono">{getCryptoSymbol(txn.crypto)}</span>
                    <span className="text-xs text-muted-foreground ml-1">{txn.crypto}</span>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(txn.status)}</td>
                  <td className="py-3 px-4 text-xs text-muted-foreground">{txn.blockchainStatus}</td>
                  <td className="py-3 px-4 text-center">
                    <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">Showing {filteredTransactions.length} transactions</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
