"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, AlertCircle, Download } from "lucide-react"

interface Settlement {
  id: string
  merchant: string
  transactionCount: number
  grossVolume: string
  fees: string
  netPayout: string
  destination: string
  status: "pending" | "approved" | "rejected"
}

const pendingSettlements: Settlement[] = [
  {
    id: "SETTLE-5001",
    merchant: "TechStore Inc",
    transactionCount: 247,
    grossVolume: "$2,450,000",
    fees: "$24,500",
    netPayout: "$2,425,500",
    destination: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    status: "pending",
  },
  {
    id: "SETTLE-5002",
    merchant: "Digital Services Ltd",
    transactionCount: 189,
    grossVolume: "$1,890,000",
    fees: "$18,900",
    netPayout: "$1,871,100",
    destination: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
    status: "pending",
  },
  {
    id: "SETTLE-5003",
    merchant: "E-Commerce Plus",
    transactionCount: 156,
    grossVolume: "$1,560,000",
    fees: "$15,600",
    netPayout: "$1,544,400",
    destination: "TQCjhMQSwMhBQ5qSCFjTCLA3xWJjMo64Vr",
    status: "pending",
  },
]

export function SettlementBatchApproval() {
  const [selectedSettlements, setSelectedSettlements] = useState<string[]>([])
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [approvalNotes, setApprovalNotes] = useState("")

  const toggleSettlement = (id: string) => {
    setSelectedSettlements((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const toggleAll = () => {
    if (selectedSettlements.length === pendingSettlements.length) {
      setSelectedSettlements([])
    } else {
      setSelectedSettlements(pendingSettlements.map((s) => s.id))
    }
  }

  const selectedTotal = pendingSettlements
    .filter((s) => selectedSettlements.includes(s.id))
    .reduce((sum, s) => sum + Number.parseFloat(s.netPayout.replace(/[$,]/g, "")), 0)

  const handleApprove = () => {
    console.log("Approving settlements:", selectedSettlements, "Notes:", approvalNotes)
    alert(`Approved ${selectedSettlements.length} settlements totaling $${selectedTotal.toLocaleString()}`)
    setShowApprovalModal(false)
    setSelectedSettlements([])
    setApprovalNotes("")
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Pending Settlements</p>
            <p className="text-2xl font-bold text-foreground mt-2">{pendingSettlements.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl font-bold text-foreground mt-2">$5.84M</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Selected</p>
            <p className="text-2xl font-bold text-foreground mt-2">{selectedSettlements.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Selected Total</p>
            <p className="text-2xl font-bold text-foreground mt-2">${(selectedTotal / 1000000).toFixed(2)}M</p>
          </CardContent>
        </Card>
      </div>

      {/* Settlements Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Batch Settlement Review</CardTitle>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground w-12">
                    <Checkbox checked={selectedSettlements.length === pendingSettlements.length} onChange={toggleAll} />
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Settlement ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Transactions</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Gross Volume</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Fees</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Net Payout</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Destination</th>
                </tr>
              </thead>
              <tbody>
                {pendingSettlements.map((settlement) => (
                  <tr key={settlement.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4">
                      <Checkbox
                        checked={selectedSettlements.includes(settlement.id)}
                        onChange={() => toggleSettlement(settlement.id)}
                      />
                    </td>
                    <td className="py-3 px-4 font-mono text-primary">{settlement.id}</td>
                    <td className="py-3 px-4 text-foreground">{settlement.merchant}</td>
                    <td className="py-3 px-4 text-right text-foreground">{settlement.transactionCount}</td>
                    <td className="py-3 px-4 text-right font-semibold text-foreground">{settlement.grossVolume}</td>
                    <td className="py-3 px-4 text-right text-muted-foreground">{settlement.fees}</td>
                    <td className="py-3 px-4 text-right font-semibold text-green-400">{settlement.netPayout}</td>
                    <td className="py-3 px-4 text-xs text-muted-foreground font-mono">
                      {settlement.destination.substring(0, 16)}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2">
        <Button variant="outline" className="bg-transparent">
          Reject Selected
        </Button>
        <Button
          onClick={() => setShowApprovalModal(true)}
          disabled={selectedSettlements.length === 0}
          className="gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          Approve Selected ({selectedSettlements.length})
        </Button>
      </div>

      {/* Approval Modal */}
      {showApprovalModal && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Confirm Settlement Approval</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-400">
                <p className="font-medium">You are about to approve {selectedSettlements.length} settlements</p>
                <p className="mt-1">Total amount: ${(selectedTotal / 1000000).toFixed(2)}M</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Approval Notes</label>
              <Textarea
                placeholder="Add any notes about this batch approval..."
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                className="mt-1"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowApprovalModal(false)} className="bg-transparent">
                Cancel
              </Button>
              <Button onClick={handleApprove} className="gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Confirm Approval
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
