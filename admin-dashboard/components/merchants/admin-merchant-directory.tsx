"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Plus, Loader2, Ban, CheckCircle, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface Merchant {
  _id: string
  name: string
  email: string
  merchantId: string
  username: string
  phone: string
  status: "active" | "blocked"
  createdAt: string
  stats: {
    totalTransactions: number
    totalVolume: number
    completedCount: number
    pendingCount: number
    expiredCount: number
  }
}

import { API_CONFIG } from "@/lib/config"

const API_BASE = API_CONFIG.ADMIN_BASE_URL

function getStatusBadge(status: string) {
  switch (status) {
    case "active":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
    case "blocked":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Blocked</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

export function AdminMerchantDirectory({ onSelectMerchant }: { onSelectMerchant: (id: string) => void }) {
  const [merchants, setMerchants] = useState<Merchant[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [sortBy, setSortBy] = useState("createdAt")
  const [sortOrder, setSortOrder] = useState("desc")
  const limit = 20

  const fetchMerchants = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder
      })

      if (searchTerm.trim()) params.append("search", searchTerm.trim())
      if (statusFilter !== "all") params.append("status", statusFilter)

      const response = await fetch(`${API_BASE}/admin/merchants?${params}`)
      const data = await response.json()

      if (data.success) {
        setMerchants(data.data)
        setTotalCount(data.pagination.totalRecords)
      } else {
        toast.error(data.message || "Failed to fetch merchants")
      }
    } catch (error) {
      console.error("Error fetching merchants:", error)
      toast.error("Failed to load merchants")
    } finally {
      setLoading(false)
    }
  }

  const toggleMerchantStatus = async (merchantId: string, currentStatus: string) => {
    try {
      const action = currentStatus === 'active' ? 'block' : 'unblock'
      const response = await fetch(`${API_BASE}/admin/merchants/${merchantId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, reason: `Admin ${action}ed merchant` })
      })

      const data = await response.json()
      if (data.success) {
        toast.success(`Merchant ${action}ed successfully`)
        fetchMerchants()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error('Error updating merchant status:', error)
      toast.error('Failed to update merchant status')
    }
  }

  useEffect(() => {
    fetchMerchants()
  }, [page, statusFilter, sortBy, sortOrder])

  const handleSearch = () => {
    setPage(1)
    fetchMerchants()
  }

  if (loading && merchants.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle>Merchant Directory</CardTitle>
          <Button onClick={fetchMerchants} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col space-y-4 min-h-0">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-2 sm:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleSearch} size="sm" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Volume</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Transactions</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Join Date</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {merchants.map((merchant) => (
                <tr
                  key={merchant._id}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => onSelectMerchant(merchant._id)}
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-foreground">{merchant.name}</p>
                      <p className="text-xs text-muted-foreground">{merchant.email}</p>
                      <p className="text-xs text-muted-foreground">ID: {merchant.merchantId}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(merchant.status)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    ${(() => {
                      const volume = merchant.stats?.totalVolume || 0;
                      if (isNaN(volume)) return '0.00';
                      if (volume >= 1000000) return (volume / 1000000).toFixed(1) + 'M';
                      if (volume >= 1000) return (volume / 1000).toFixed(0) + 'K';
                      return volume.toFixed(2);
                    })()}
                  </td>
                  <td className="py-3 px-4 text-right text-foreground">
                    <div>
                      <p className="font-medium">{merchant.stats.totalTransactions.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">
                        {merchant.stats.completedCount} completed
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(merchant.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex gap-1 justify-center">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectMerchant(merchant._id)
                        }}
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleMerchantStatus(merchant._id, merchant.status)
                        }}
                        className={merchant.status === 'active' ? 'text-red-500 hover:text-red-600' : 'text-green-500 hover:text-green-600'}
                      >
                        {merchant.status === 'active' ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden flex-1 overflow-y-auto space-y-3">
          {merchants.map((merchant) => (
            <Card 
              key={merchant._id} 
              className="cursor-pointer hover:bg-secondary/30 transition-colors"
              onClick={() => onSelectMerchant(merchant._id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">{merchant.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{merchant.email}</p>
                    <p className="text-xs text-muted-foreground">ID: {merchant.merchantId}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-3">
                    {getStatusBadge(merchant.status)}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleMerchantStatus(merchant._id, merchant.status)
                      }}
                      className={merchant.status === 'active' ? 'text-red-500 hover:text-red-600' : 'text-green-500 hover:text-green-600'}
                    >
                      {merchant.status === 'active' ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Volume</p>
                    <p className="font-semibold text-foreground">
                    ${(() => {
                      // Log the raw value for debugging
                      console.log(`Volume for ${merchant.name}:`, {
                        rawVolume: merchant.stats.totalVolume,
                        type: typeof merchant.stats.totalVolume
                      });
                      
                      const volume = parseFloat(merchant.stats.totalVolume?.toString() || '0');
                      if (isNaN(volume)) {
                        console.warn('Invalid volume for merchant:', merchant.name);
                        return '0.00';
                      }
                      
                      // Format based on size
                      if (volume >= 1000000) return (volume / 1000000).toFixed(1) + 'M';
                      if (volume >= 1000) return (volume / 1000).toFixed(0) + 'K';
                      return volume.toFixed(2);
                    })()}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Transactions</p>
                    <p className="font-semibold text-foreground">{merchant.stats.totalTransactions.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{merchant.stats.completedCount} completed</p>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
                  <p className="text-xs text-muted-foreground">
                    Joined: {new Date(merchant.createdAt).toLocaleDateString()}
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectMerchant(merchant._id)
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex-shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground order-2 sm:order-1">
            Showing {merchants.length} of {totalCount} merchants
          </p>
          <div className="flex gap-2 items-center order-1 sm:order-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || loading}
            >
              Previous
            </Button>
            <span className="px-3 py-1 text-sm whitespace-nowrap">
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