"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Filter, Download, Loader2, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface Transaction {
  _id: string
  paymentId: string
  orderId: string
  merchantOrderId: string
  baseAmount: number
  baseCurrency: string
  settledCurrency: string
  network: string
  status: "Completed" | "Pending" | "Expired"
  createdAt: string
  merchant: {
    name: string
    merchantId: string
    email: string
  }
  customerEmail?: string
  transactionHash?: string
  confirmationStatus: number
}

import { API_CONFIG } from "@/lib/config"

const API_BASE = API_CONFIG.ADMIN_BASE_URL

function getStatusBadge(status: string) {
  switch (status) {
    case "Completed":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>
    case "Pending":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    case "Expired":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Expired</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

function getNetworkSymbol(network: string) {
  switch (network) {
    case "ETH":
      return "Ξ"
    case "BSC":
      return "🔶"
    case "TRX":
      return "⚡"
    case "MATIC":
      return "🔷"
    default:
      return "◆"
  }
}

export function AdminTransactionTable({ onSelectTransaction }: { onSelectTransaction: (id: string) => void }) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [networkFilter, setNetworkFilter] = useState("all")
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [sortBy, setSortBy] = useState("createdAt")
  const [sortOrder, setSortOrder] = useState("desc")
  const limit = 20

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder
      })

      if (statusFilter !== "all") params.append("status", statusFilter)
      if (networkFilter !== "all") params.append("network", networkFilter)
      if (searchTerm.trim()) params.append("search", searchTerm.trim())

      const response = await fetch(`${API_BASE}/admin/transactions?${params}`)
      const data = await response.json()

      if (data.success) {
        setTransactions(data.data)
        setTotalCount(data.pagination.totalRecords)
      } else {
        toast.error(data.message || "Failed to fetch transactions")
      }
    } catch (error) {
      console.error("Error fetching transactions:", error)
      toast.error("Failed to fetch transactions")
    } finally {
      setLoading(false)
    }
  }

  const updateTransactionStatus = async (transactionId: string, newStatus: string) => {
    try {
      const response = await fetch(`${API_BASE}/admin/transactions/${transactionId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, reason: 'Admin update' })
      })

      const data = await response.json()
      if (data.success) {
        toast.success('Transaction status updated')
        fetchTransactions()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error('Error updating transaction:', error)
      toast.error('Failed to update transaction')
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [page, statusFilter, networkFilter, sortBy, sortOrder])

  const handleSearch = () => {
    setPage(1)
    fetchTransactions()
  }

  if (loading && transactions.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>All Transactions</CardTitle>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex gap-2 flex-wrap items-center">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, merchant, or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Expired">Expired</SelectItem>
            </SelectContent>
          </Select>

          <Select value={networkFilter} onValueChange={setNetworkFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Networks</SelectItem>
              <SelectItem value="ETH">ETH</SelectItem>
              <SelectItem value="BSC">BSC</SelectItem>
              <SelectItem value="TRX">TRX</SelectItem>
              <SelectItem value="MATIC">MATIC</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleSearch} size="sm" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          </Button>
          
          <Button onClick={fetchTransactions} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Payment ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Timestamp</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Customer</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Amount</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Network</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Confirmations</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr
                  key={txn._id}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => onSelectTransaction(txn._id)}
                >
                  <td className="py-3 px-4 font-mono text-primary">{txn.paymentId}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(txn.createdAt).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-foreground font-medium">{txn.merchant?.name || 'Unknown'}</p>
                      <p className="text-xs text-muted-foreground">{txn.merchant?.merchantId}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {txn.customerEmail || 'N/A'}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    ${txn.baseAmount.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-mono">{getNetworkSymbol(txn.network)}</span>
                    <span className="text-xs text-muted-foreground ml-1">{txn.network}</span>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(txn.status)}</td>
                  <td className="py-3 px-4 text-xs text-muted-foreground">
                    {txn.confirmationStatus || 0} confirmations
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex gap-1 justify-center">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectTransaction(txn._id)
                        }}
                      >
                        View
                      </Button>
                      <Select onValueChange={(value) => updateTransactionStatus(txn._id, value)}>
                        <SelectTrigger className="w-20 h-8">
                          <SelectValue placeholder="Update" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Completed">Complete</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Expired">Expire</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {transactions.length} of {totalCount} transactions
          </p>
          <div className="flex gap-2 items-center">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || loading}
            >
              Previous
            </Button>
            <span className="px-3 py-1 text-sm">
              Page {page} of {Math.ceil(totalCount / limit)}
            </span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setPage(p => p + 1)}
              disabled={page >= Math.ceil(totalCount / limit) || loading}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}