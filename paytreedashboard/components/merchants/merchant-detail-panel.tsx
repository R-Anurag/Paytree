"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Copy, Eye, EyeOff, RefreshCw, AlertCircle, Search, Filter, Download } from "lucide-react"
import { useState, useMemo, useCallback, memo, useEffect, useRef } from "react"
import { useMerchant } from "@/hooks/use-merchant"
import { copyToClipboard } from "@/lib/clipboard"
import { useToast } from "@/hooks/use-toast"
import { updateMerchantStatus } from "@/lib/api"
import { exportMerchantData } from "@/lib/export"

interface MerchantDetailPanelProps {
  merchantId: string
  onClose: () => void
}

export const MerchantDetailPanel = memo(function MerchantDetailPanel({ merchantId, onClose }: MerchantDetailPanelProps) {
  const [showApiKey, setShowApiKey] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const { merchant, loading, error, refetch } = useMerchant(merchantId)
  const { toast } = useToast()
  const panelRef = useRef<HTMLDivElement>(null)

  const handleCopyApiKey = useCallback(async () => {
    if (merchant?.apiKey) {
      const success = await copyToClipboard(merchant.apiKey)
      toast({
        title: success ? "Copied!" : "Failed to copy",
        description: success ? "API key copied to clipboard" : "Please try again",
        variant: success ? "default" : "destructive"
      })
    }
  }, [merchant?.apiKey, toast])



  const handleMerchantAction = useCallback(async (action: 'block' | 'activate') => {
    try {
      const response = await updateMerchantStatus(merchantId, action)
      if (response.success) {
        toast({
          title: "Success",
          description: `Merchant ${action}ed successfully`
        })
        refetch() // Refresh merchant data
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${action} merchant`,
        variant: "destructive"
      })
    }
  }, [merchantId, toast, refetch])

  const handleExportData = useCallback((format: 'json' | 'csv') => {
    if (merchant) {
      exportMerchantData(merchant, format)
      toast({
        title: "Export Started",
        description: `Merchant data exported as ${format.toUpperCase()}`
      })
    }
  }, [merchant, toast])

  // Focus management
  useEffect(() => {
    if (panelRef.current) {
      panelRef.current.focus()
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'c':
            if (merchant?.apiKey) {
              e.preventDefault()
              handleCopyApiKey()
            }
            break
          case 'r':
            e.preventDefault()
            refetch()
            break
          case 'e':
            if (e.shiftKey) {
              e.preventDefault()
              handleExportData('json')
            }
            break
        }
      }
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [merchant?.apiKey, handleCopyApiKey, refetch, handleExportData, onClose])

  // Calculate volumes using same logic as transaction-volume-chart-new.tsx
  const volumeMetrics = useMemo(() => {
    if (!merchant?.transactions) return { totalVolume: 0, monthlyVolume: 0, avgTransaction: 0 }
    
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    
    // Calculate total volume (sum of all baseAmount)
    const totalVolume = merchant.transactions.reduce((sum, tx) => {
      const amount = parseFloat(tx.amount.replace('$', '').replace(',', '')) || 0
      return sum + amount
    }, 0)
    
    // Calculate monthly volume (current month only)
    const monthlyVolume = merchant.transactions
      .filter(tx => new Date(tx.date) >= monthStart)
      .reduce((sum, tx) => {
        const amount = parseFloat(tx.amount.replace('$', '').replace(',', '')) || 0
        return sum + amount
      }, 0)
    
    // Calculate average transaction
    const avgTransaction = merchant.transactions.length > 0 ? totalVolume / merchant.transactions.length : 0
    
    return { totalVolume, monthlyVolume, avgTransaction }
  }, [merchant?.transactions])

  const filteredTransactions = useMemo(() => {
    if (!merchant?.transactions) return []
    
    return merchant.transactions.filter(txn => {
      const matchesSearch = searchTerm === '' || 
        txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        txn.amount.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || txn.status === statusFilter
      
      return matchesSearch && matchesStatus
    })
  }, [merchant?.transactions, searchTerm, statusFilter])

  if (loading) {
    return (
      <Card className="bg-card border-border h-full flex flex-col min-w-0">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 min-w-0">
          <Skeleton className="h-6 w-48" />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex-1 space-y-4 min-w-0">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <div className="flex gap-2 flex-wrap">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-24" />
            </div>
          </div>
          <div className="space-y-2 pb-4 border-b border-border">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-8 w-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="bg-card border-border h-full flex flex-col min-w-0">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 min-w-0">
          <CardTitle className="text-lg flex items-center gap-2 text-destructive">
            <AlertCircle className="w-5 h-5" />
            Error Loading Merchant
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex-1 space-y-4 min-w-0">
          <div className="text-center py-8">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <Button onClick={refetch} variant="outline" size="sm" className="hover:bg-accent/50">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!merchant) return null

  return (
    <Card 
      ref={panelRef}
      className="bg-card border-border h-full flex flex-col min-w-0" 
      role="dialog" 
      aria-labelledby="merchant-title"
      tabIndex={-1}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 min-w-0">
        <CardTitle id="merchant-title" className="text-lg flex items-center gap-2 truncate min-w-0 flex-1">
          {merchant.name}
          <Button variant="ghost" size="icon" onClick={refetch} aria-label="Refresh merchant data">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close merchant panel">
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-4 min-w-0">
        {/* Status Section */}
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</p>
          <div className="flex gap-2 flex-wrap">
            <Badge className={`${
              merchant.status === 'active' 
                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                : merchant.status === 'suspended'
                ? 'bg-red-500/20 text-red-400 border-red-500/30'
                : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
            }`}>
              {merchant.status.charAt(0).toUpperCase() + merchant.status.slice(1)}
            </Badge>
            <Badge className={`${
              merchant.kycStatus === 'approved'
                ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                : merchant.kycStatus === 'pending'
                ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                : 'bg-red-500/20 text-red-400 border-red-500/30'
            }`}>
              KYC {merchant.kycStatus.charAt(0).toUpperCase() + merchant.kycStatus.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 pb-4 border-b border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Contact</p>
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
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="financial" className="space-y-3">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Volume</p>
                <p className="text-lg font-semibold text-foreground">
                  ${volumeMetrics.totalVolume >= 1000000 
                    ? (volumeMetrics.totalVolume / 1000000).toFixed(1) + 'M'
                    : volumeMetrics.totalVolume >= 1000
                    ? (volumeMetrics.totalVolume / 1000).toFixed(0) + 'K'
                    : volumeMetrics.totalVolume.toFixed(0)
                  }
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Monthly Volume</p>
                <p className="text-lg font-semibold text-foreground">
                  ${volumeMetrics.monthlyVolume >= 1000000 
                    ? (volumeMetrics.monthlyVolume / 1000000).toFixed(1) + 'M'
                    : volumeMetrics.monthlyVolume >= 1000
                    ? (volumeMetrics.monthlyVolume / 1000).toFixed(0) + 'K'
                    : volumeMetrics.monthlyVolume.toFixed(0)
                  }
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Avg Transaction</p>
                <p className="text-lg font-semibold text-foreground">
                  ${volumeMetrics.avgTransaction.toFixed(0)}
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Settlement</p>
              <div className="space-y-1">
                <p className="text-sm text-foreground">{merchant.settlementSchedule}</p>
                <p className="text-sm text-foreground">{merchant.settlementMethod}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="api" className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">API Key</p>
              <div className="flex gap-2">
                <Input
                  type={showApiKey ? "text" : "password"}
                  value={merchant.apiKey}
                  readOnly
                  className="flex-1 text-xs min-w-0"
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowApiKey(!showApiKey)} 
                  className="px-2 hover:bg-accent/50"
                  aria-label={showApiKey ? "Hide API key" : "Show API key"}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleCopyApiKey} 
                  className="px-2 hover:bg-accent/50"
                  aria-label="Copy API key to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Webhook URL</p>
              <div className="flex gap-2">
                <Input
                  value={merchant.webhookUrl}
                  readOnly
                  className="flex-1 text-xs min-w-0"
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => copyToClipboard(merchant.webhookUrl).then(success => 
                    toast({
                      title: success ? "Copied!" : "Failed",
                      description: success ? "Webhook URL copied" : "Please try again"
                    })
                  )} 
                  className="px-2 hover:bg-accent/50"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Rate Limit</p>
              <p className="text-sm text-foreground">{merchant.rateLimit}</p>
            </div>
  
          </TabsContent>

          <TabsContent value="activity" className="space-y-3">
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 text-xs"
                    aria-label="Search transactions by ID or amount"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32" aria-label="Filter transactions by status">
                    <Filter className="w-4 h-4 mr-1" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((txn) => (
                <div
                  key={txn.id}
                  className="flex justify-between items-center p-2 bg-secondary/30 rounded border border-border/50 hover:bg-secondary/40 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{txn.id}</p>
                    <p className="text-xs text-muted-foreground">{txn.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{txn.amount}</p>
                    <Badge className={`text-xs ${
                      txn.status === 'completed'
                        ? 'bg-green-500/20 text-green-400 border-green-500/30'
                        : txn.status === 'pending'
                        ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                        : 'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}>
                      {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {merchant.transactions.length === 0 ? 'No recent transactions' : 'No transactions match your filters'}
                </p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  {merchant.transactions.length === 0 ? 'Transactions will appear here once processed' : 'Try adjusting your search or filter'}
                </p>
              </div>
            )}
          </TabsContent>


        </Tabs>

        {/* Quick Actions   merchant page details*/}
        <div className="pt-4 border-t border-border space-y-2">
          <div className="flex gap-2">
            {merchant.status === 'active' ? (
              <Button 
                variant="destructive" 
                size="sm" 
                className="flex-1" 
                onClick={() => handleMerchantAction('block')}
                aria-label="Suspend merchant account"
              >
                Suspend
              </Button>
            ) : (
              <Button 
                variant="default" 
                size="sm" 
                className="flex-1" 
                onClick={() => handleMerchantAction('activate')}
                aria-label="Activate merchant account"
              >
                Activate
              </Button>
            )}

          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1" 
              onClick={() => handleExportData('json')}
              aria-label="Export merchant data as JSON file"
            >
              <Download className="w-4 h-4 mr-2" />
              JSON
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1" 
              onClick={() => handleExportData('csv')}
              aria-label="Export merchant data as CSV file"
            >
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
