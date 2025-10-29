"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, CheckCircle2, Link2, Download } from "lucide-react"

interface UnmatchedTransaction {
  id: string
  timestamp: string
  merchant: string
  amount: string
  crypto: string
  status: "unmatched" | "partial" | "disputed"
  settlementAmount?: string
  variance?: string
}

const unmatchedTransactions: UnmatchedTransaction[] = [
  {
    id: "TXN-10045",
    timestamp: "2024-03-20 10:15:00",
    merchant: "ANEESH TECH PVT LTD",
    amount: "$2,450.00",
    crypto: "BTC",
    status: "unmatched",
  },
  {
    id: "TXN-10046",
    timestamp: "2024-03-20 09:45:30",
    merchant: "Digital Services Ltd",
    amount: "$1,200.50",
    crypto: "ETH",
    status: "partial",
    settlementAmount: "$1,195.00",
    variance: "-$5.50",
  },
  {
    id: "TXN-10047",
    timestamp: "2024-03-20 08:30:15",
    merchant: "Global Payments Co",
    amount: "$5,800.00",
    crypto: "USDT",
    status: "disputed",
    settlementAmount: "$5,750.00",
    variance: "-$50.00",
  },
]

const discrepancyReports = [
  {
    date: "2024-03-20",
    totalTransactions: 1247,
    totalAmount: "$2,450,000",
    matchedCount: 1243,
    unmatchedCount: 4,
    variance: "$2,450",
    status: "resolved",
  },
  {
    date: "2024-03-19",
    totalTransactions: 1189,
    totalAmount: "$2,340,000",
    matchedCount: 1189,
    unmatchedCount: 0,
    variance: "$0",
    status: "resolved",
  },
  {
    date: "2024-03-18",
    totalTransactions: 1156,
    totalAmount: "$2,280,000",
    matchedCount: 1155,
    unmatchedCount: 1,
    variance: "$500",
    status: "resolved",
  },
]

export function TransactionReconciliation() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  return (
    <Tabs defaultValue="unmatched" className="space-y-6">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="unmatched">Unmatched Transactions</TabsTrigger>
        <TabsTrigger value="manual">Manual Matching</TabsTrigger>
        <TabsTrigger value="reports">Discrepancy Reports</TabsTrigger>
      </TabsList>

      {/* Unmatched Transactions Tab */}
      <TabsContent value="unmatched" className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Total Unmatched</p>
              <p className="text-2xl font-bold text-foreground mt-2">4</p>
              <p className="text-xs text-red-400 mt-1">Requires attention</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Total Variance</p>
              <p className="text-2xl font-bold text-foreground mt-2">$2,450</p>
              <p className="text-xs text-yellow-400 mt-1">Pending resolution</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Match Rate</p>
              <p className="text-2xl font-bold text-foreground mt-2">99.7%</p>
              <p className="text-xs text-green-400 mt-1">Excellent</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Unmatched Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Transaction ID</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Timestamp</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Variance</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {unmatchedTransactions.map((txn) => (
                    <tr key={txn.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4 font-mono text-primary">{txn.id}</td>
                      <td className="py-3 px-4 text-muted-foreground">{txn.timestamp}</td>
                      <td className="py-3 px-4 text-foreground">{txn.merchant}</td>
                      <td className="py-3 px-4 text-right font-semibold text-foreground">{txn.amount}</td>
                      <td className="py-3 px-4">
                        {txn.status === "unmatched" && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Unmatched</Badge>
                        )}
                        {txn.status === "partial" && (
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Partial</Badge>
                        )}
                        {txn.status === "disputed" && (
                          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">Disputed</Badge>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right text-muted-foreground">{txn.variance || "-"}</td>
                      <td className="py-3 px-4 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedTransaction(txn.id)}
                          className="gap-1"
                        >
                          <Link2 className="w-4 h-4" />
                          Match
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Manual Matching Tab */}
      <TabsContent value="manual" className="space-y-4">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Manual Transaction Matching</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Select Transaction</label>
                <select className="w-full mt-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>TXN-10045 - $2,450.00</option>
                  <option>TXN-10046 - $1,200.50</option>
                  <option>TXN-10047 - $5,800.00</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Select Settlement</label>
                <select className="w-full mt-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>SETTLE-5001 - $2,450.00</option>
                  <option>SETTLE-5002 - $1,200.50</option>
                  <option>SETTLE-5003 - $5,800.00</option>
                </select>
              </div>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-400">
                Amounts must match exactly. If there's a variance, it will be flagged for review.
              </p>
            </div>
            <Button className="w-full gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Confirm Match
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Discrepancy Reports Tab */}
      <TabsContent value="reports" className="space-y-4">
        <div className="flex justify-end">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Daily Discrepancy Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Total Transactions</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Total Amount</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Matched</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Unmatched</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Variance</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {discrepancyReports.map((report) => (
                    <tr key={report.date} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4 text-foreground">{report.date}</td>
                      <td className="py-3 px-4 text-right text-foreground">{report.totalTransactions}</td>
                      <td className="py-3 px-4 text-right font-semibold text-foreground">{report.totalAmount}</td>
                      <td className="py-3 px-4 text-right text-green-400">{report.matchedCount}</td>
                      <td className="py-3 px-4 text-right text-red-400">{report.unmatchedCount}</td>
                      <td className="py-3 px-4 text-right text-muted-foreground">{report.variance}</td>
                      <td className="py-3 px-4 text-center">
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Resolved</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
