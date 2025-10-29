"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { X, Copy, ExternalLink, Mail, Phone } from "lucide-react"
import { useState, useEffect } from "react"
import { API_CONFIG } from "@/lib/config"
import { toast } from "sonner"

interface TransactionDetailModalProps {
  transactionId: string
  onClose: () => void
}

interface TransactionData {
  _id: string
  paymentId: string
  orderId?: string
  baseAmount: number
  baseCurrency: string
  settledCurrency: string
  network: string
  status: string
  createdAt: string
  merchant: {
    name: string
    email: string
    phone?: string
    merchantId: string
  }
  customerEmail?: string
  customerPhone?: string
  transactionHash?: string
  depositAddress?: string
  fromAddress?: string
}

const API_BASE = API_CONFIG.ADMIN_BASE_URL

export function TransactionDetailModal({ transactionId, onClose }: TransactionDetailModalProps) {
  const [notes, setNotes] = useState("")
  const [transaction, setTransaction] = useState<TransactionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showContactDialog, setShowContactDialog] = useState(false)

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await fetch(`${API_BASE}/admin/transactions/${transactionId}`)
        const data = await response.json()
        if (data.success) {
          setTransaction(data.transaction)
        } else {
          toast.error('Failed to load transaction details')
        }
      } catch (error) {
        console.error('Error fetching transaction:', error)
        toast.error('Failed to load transaction details')
      } finally {
        setLoading(false)
      }
    }

    fetchTransaction()
  }, [transactionId])

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="bg-card border-border w-full max-w-2xl">
          <CardContent className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!transaction) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="bg-card border-border w-full max-w-2xl">
          <CardContent className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">Transaction not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-card border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 sticky top-0 bg-card border-b border-border">
          <CardTitle className="text-lg">Transaction Details</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Transaction Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Payment ID</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm font-mono text-foreground">{transaction.paymentId}</p>
                <Button variant="ghost" size="sm" className="px-2" onClick={() => navigator.clipboard.writeText(transaction.paymentId)}>
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Status</p>
              <Badge className={`mt-1 ${
                transaction.status === 'Completed' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                transaction.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                'bg-red-500/20 text-red-400 border-red-500/30'
              }`}>{transaction.status}</Badge>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Amount</p>
              <p className="text-lg font-semibold text-foreground mt-1">${transaction.baseAmount.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Network</p>
              <p className="text-sm text-foreground mt-1">{transaction.network}</p>
            </div>
          </div>

          {/* Customer Details */}
          <div className="space-y-3 pb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Customer Information</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm text-foreground mt-1">{transaction.customerEmail || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm text-foreground mt-1">{transaction.customerPhone || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="space-y-3 pb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Transaction Details</p>
            <div className="space-y-3">
              {transaction.transactionHash && (
                <div>
                  <p className="text-xs text-muted-foreground">Transaction Hash</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs font-mono text-foreground break-all">{transaction.transactionHash}</p>
                    <Button variant="ghost" size="sm" className="px-2" onClick={() => navigator.clipboard.writeText(transaction.transactionHash || '')}>
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              )}
              {transaction.depositAddress && (
                <div>
                  <p className="text-xs text-muted-foreground">Deposit Address</p>
                  <p className="text-xs font-mono text-foreground mt-1">{transaction.depositAddress}</p>
                </div>
              )}
              {transaction.fromAddress && (
                <div>
                  <p className="text-xs text-muted-foreground">From Address</p>
                  <p className="text-xs font-mono text-foreground mt-1">{transaction.fromAddress}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground">Created At</p>
                <p className="text-sm text-foreground mt-1">{new Date(transaction.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Admin Notes */}
          <div className="space-y-2 pb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Admin Notes</p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add internal notes about this transaction..."
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 bg-transparent"
              onClick={() => setShowContactDialog(true)}
            >
              Contact Merchant
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contact Merchant Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Contact Merchant</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-secondary/30 rounded-lg border border-border">
              <h4 className="font-medium text-foreground mb-3">{transaction.merchant.name}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{transaction.merchant.email}</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="px-2"
                    onClick={() => navigator.clipboard.writeText(transaction.merchant.email)}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
                {transaction.merchant.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{transaction.merchant.phone}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="px-2"
                      onClick={() => navigator.clipboard.writeText(transaction.merchant.phone || '')}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => window.open(`mailto:${transaction.merchant.email}`)}
              >
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
              {transaction.merchant.phone && (
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => window.open(`tel:${transaction.merchant.phone}`)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
