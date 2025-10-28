"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Loader2
} from "lucide-react"

interface PlatformStats {
  totalTransactions: number
  totalMerchants: number
  activeMerchants: number
  blockedMerchants: number
  totalVolume: number
  avgTransaction: number
  statusBreakdown: {
    completed: number
    pending: number
    expired: number
  }
  successRate: string
}

interface RecentActivity {
  _id: string
  paymentId: string
  baseAmount: number
  status: string
  createdAt: string
  merchant: {
    name: string
    merchantId: string
  }
}

import { API_CONFIG } from "@/lib/config"
import { useTransactions } from "@/context/TransactionContext"
import { useMemo } from "react"

const API_BASE = API_CONFIG.ADMIN_BASE_URL

export function AdminPlatformStats() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(true)
  const { transactions } = useTransactions()

  // Calculate stats from transactions if API fails
  const calculatedStats = useMemo(() => {
    if (!transactions.length) return null
    
    const totalTransactions = transactions.length
    const totalVolume = transactions.reduce((sum, tx) => sum + tx.baseAmount, 0)
    const avgTransaction = totalVolume / totalTransactions
    
    const statusCounts = transactions.reduce((acc, tx) => {
      const status = tx.status.toLowerCase()
      acc[status] = (acc[status] || 0) + 1
      return acc
    }, {} as any)
    
    const completed = statusCounts.completed || 0
    const pending = statusCounts.pending || 0
    const expired = statusCounts.expired || 0
    
    return {
      totalTransactions,
      totalMerchants: 1, // Will be overridden by API
      activeMerchants: 1,
      blockedMerchants: 0,
      totalVolume,
      avgTransaction,
      statusBreakdown: { completed, pending, expired },
      successRate: totalTransactions > 0 ? ((completed / totalTransactions) * 100).toFixed(2) : '0'
    }
  }, [transactions])

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/admin/stats`)
      const data = await response.json()
      
      if (data.success) {
        setStats(data.stats)
        setRecentActivity(data.recentActivity)
      }
    } catch (error) {
      console.error("AdminPlatformStats Error:", {
        url: `${API_BASE}/admin/stats`,
        error: error.message,
        type: error.name
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    // Refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  const displayStats = stats || calculatedStats
  
  if (loading || !displayStats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "Pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "Expired":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Merchants</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.totalMerchants.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {displayStats.activeMerchants} active, {displayStats.blockedMerchants} blocked
                </p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold text-foreground">${displayStats.totalVolume.toLocaleString()}</p>
                <p className="text-xs text-green-500 mt-1">
                  {displayStats.successRate}% success rate
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.totalTransactions.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  ${displayStats.avgTransaction.toFixed(2)} avg
                </p>
              </div>
              <CreditCard className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Issues</p>
                <p className="text-2xl font-bold text-foreground">
                  {displayStats.statusBreakdown.pending + displayStats.statusBreakdown.expired}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {displayStats.statusBreakdown.pending} pending, {displayStats.statusBreakdown.expired} expired
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-xl font-bold text-green-500">{displayStats.statusBreakdown.completed.toLocaleString()}</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-xl font-bold text-yellow-500">{displayStats.statusBreakdown.pending.toLocaleString()}</p>
              </div>
              <Clock className="w-6 h-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expired</p>
                <p className="text-xl font-bold text-red-500">{displayStats.statusBreakdown.expired.toLocaleString()}</p>
              </div>
              <XCircle className="w-6 h-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent 
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity._id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <div className="flex items-center gap-3">
                  {getStatusIcon(activity.status)}
                  <div>
                    <p className="font-medium text-foreground">
                      {activity.merchant?.name || 'Unknown Merchant'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      TYLT Link: {activity.paymentId}    
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    ${activity.baseAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(activity.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            {recentActivity.length === 0 && (
              <p className="text-center text-muted-foreground py-4">
                No recent activity
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}