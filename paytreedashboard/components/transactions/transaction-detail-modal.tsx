"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, Copy, ExternalLink } from "lucide-react"
import { useState } from "react"

interface TransactionDetailModalProps {
  transactionId: string
  onClose: () => void
}

export function TransactionDetailModal({ transactionId, onClose }: TransactionDetailModalProps) {
  const [notes, setNotes] = useState("")

  // Mock transaction data
  const transaction = {
    id: transactionId,
    merchant: "TechStore Inc",
    customer: "CUST-***2847",
    amount: "$2,450.00",
    crypto: "BTC",
    status: "completed",
    timestamp: "2024-03-20 14:32:15",
    txHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    blockNumber: "19845621",
    fromAddress: "1A1z7agoat...XwQCd",
    toAddress: "3J98t1WpEZ...73qqQ",
    gasFee: "$12.50",
    confirmations: 6,
    requiredConfirmations: 6,
    riskScore: "Low",
    fraudIndicators: "None",
    amlStatus: "Passed",
    ipAddress: "192.168.1.1",
    geolocation: "United States",
    deviceFingerprint: "abc123def456",
    previousTransactions: 47,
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
              <p className="text-xs font-medium text-muted-foreground uppercase">Transaction ID</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm font-mono text-foreground">{transaction.id}</p>
                <Button variant="ghost" size="sm" className="px-2">
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Status</p>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-1">Completed</Badge>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Amount</p>
              <p className="text-lg font-semibold text-foreground mt-1">{transaction.amount}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Crypto</p>
              <p className="text-sm text-foreground mt-1">{transaction.crypto}</p>
            </div>
          </div>

          {/* Payment Flow Timeline */}
          <div className="space-y-3 pb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Payment Flow</p>
            <div className="space-y-2">
              {[
                { step: "Customer Initiated", time: "14:32:00", status: "completed" },
                { step: "Payment Detected", time: "14:32:05", status: "completed" },
                { step: "Blockchain Confirmations", time: "14:32:15", status: "completed" },
                { step: "Settlement Ready", time: "14:32:20", status: "completed" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${item.status === "completed" ? "bg-green-500" : "bg-gray-500"}`}
                  />
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{item.step}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="blockchain" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
              <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
              <TabsTrigger value="customer">Customer</TabsTrigger>
            </TabsList>

            <TabsContent value="blockchain" className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Transaction Hash</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs font-mono text-foreground break-all">{transaction.txHash}</p>
                  <Button variant="ghost" size="sm" className="px-2">
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Block Number</p>
                  <p className="text-sm text-foreground mt-1">{transaction.blockNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Confirmations</p>
                  <p className="text-sm text-foreground mt-1">
                    {transaction.confirmations} / {transaction.requiredConfirmations}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">From Address</p>
                <p className="text-xs font-mono text-foreground mt-1">{transaction.fromAddress}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">To Address</p>
                <p className="text-xs font-mono text-foreground mt-1">{transaction.toAddress}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Gas Fee</p>
                <p className="text-sm text-foreground mt-1">{transaction.gasFee}</p>
              </div>
            </TabsContent>

            <TabsContent value="risk" className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Risk Score</p>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-1">
                  {transaction.riskScore}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Fraud Indicators</p>
                <p className="text-sm text-foreground mt-1">{transaction.fraudIndicators}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">AML Screening</p>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-1">
                  {transaction.amlStatus}
                </Badge>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Customer ID</p>
                <p className="text-sm text-foreground mt-1">{transaction.customer}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">IP Address</p>
                <p className="text-sm text-foreground mt-1">{transaction.ipAddress}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Geolocation</p>
                <p className="text-sm text-foreground mt-1">{transaction.geolocation}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Device Fingerprint</p>
                <p className="text-xs font-mono text-foreground mt-1">{transaction.deviceFingerprint}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Previous Transactions</p>
                <p className="text-sm text-foreground mt-1">{transaction.previousTransactions}</p>
              </div>
            </TabsContent>
          </Tabs>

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
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              Flag Transaction
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              Initiate Refund
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              Contact Merchant
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
