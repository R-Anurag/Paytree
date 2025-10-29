"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronDown } from "lucide-react"

interface SettlementItem {
  id: string
  merchant: string
  transactionCount: number
  grossVolume: string
  fees: string
  netPayout: string
  wallet: string
}

const mockSettlements: SettlementItem[] = [
  {
    id: "M001",
    merchant: "ANEESH TECH PVT LTD",
    transactionCount: 1247,
    grossVolume: "$2.4M",
    fees: "$24K",
    netPayout: "$2.376M",
    wallet: "1A1z7agoat...XwQCd",
  },
  {
    id: "M002",
    merchant: "Digital Services Ltd",
    transactionCount: 892,
    grossVolume: "$1.8M",
    fees: "$18K",
    netPayout: "$1.782M",
    wallet: "3J98t1WpEZ...73qqQ",
  },
  {
    id: "M004",
    merchant: "E-Commerce Plus",
    transactionCount: 1856,
    grossVolume: "$3.2M",
    fees: "$32K",
    netPayout: "$3.168M",
    wallet: "bc1qw508d6qe...jajzc",
  },
]

export function SettlementProcessing() {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  const toggleSelect = (id: string) => {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const toggleSelectAll = () => {
    if (selectedItems.length === mockSettlements.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(mockSettlements.map((s) => s.id))
    }
  }

  const totalNetPayout = mockSettlements
    .filter((s) => selectedItems.includes(s.id))
    .reduce((sum, s) => sum + Number.parseFloat(s.netPayout.replace(/[$,M]/g, "")), 0)

  return (
    <div className="space-y-6">
      {/* Batch Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Settlement Batch Review</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="bg-transparent">
                Export CSV
              </Button>
              <Button size="sm" disabled={selectedItems.length === 0}>
                Approve Selected
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50">
            <div>
              <p className="text-xs text-muted-foreground">Selected Merchants</p>
              <p className="text-2xl font-bold text-foreground">{selectedItems.length}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Net Payout</p>
              <p className="text-2xl font-bold text-foreground">${totalNetPayout.toFixed(2)}M</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Processing Time</p>
              <p className="text-2xl font-bold text-foreground">~2-4h</p>
            </div>
          </div>

          {/* Settlement Items */}
          <div className="space-y-2">
            {/* Select All */}
            <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg border border-border/50">
              <Checkbox checked={selectedItems.length === mockSettlements.length} onChange={toggleSelectAll} />
              <span className="text-sm font-medium text-foreground">Select All</span>
            </div>

            {/* Individual Items */}
            {mockSettlements.map((settlement) => (
              <div key={settlement.id} className="border border-border rounded-lg overflow-hidden">
                <div
                  className="flex items-center gap-3 p-4 bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => setExpandedItem(expandedItem === settlement.id ? null : settlement.id)}
                >
                  <Checkbox
                    checked={selectedItems.includes(settlement.id)}
                    onChange={() => toggleSelect(settlement.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{settlement.merchant}</p>
                    <p className="text-xs text-muted-foreground">{settlement.transactionCount} transactions</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{settlement.netPayout}</p>
                    <p className="text-xs text-muted-foreground">Net Payout</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform ${
                      expandedItem === settlement.id ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {/* Expanded Details */}
                {expandedItem === settlement.id && (
                  <div className="p-4 bg-card border-t border-border space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Gross Volume</p>
                        <p className="text-sm font-semibold text-foreground">{settlement.grossVolume}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Platform Fees</p>
                        <p className="text-sm font-semibold text-foreground">{settlement.fees}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Destination Wallet</p>
                      <p className="text-xs font-mono text-foreground break-all">{settlement.wallet}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Reject
                      </Button>
                      <Button size="sm" className="flex-1">
                        Approve
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bulk Actions */}
          <div className="flex gap-2 pt-4 border-t border-border">
            <Button variant="outline" className="flex-1 bg-transparent">
              Reject All
            </Button>
            <Button className="flex-1" disabled={selectedItems.length === 0}>
              Approve All ({selectedItems.length})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payout Configuration */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Payout Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Settlement Frequency</label>
              <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Bi-weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Minimum Payout Threshold</label>
              <input
                type="text"
                placeholder="$1,000"
                className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Hold Period (days)</label>
              <input
                type="number"
                placeholder="0"
                className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Approval Mode</label>
              <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Manual</option>
                <option>Automatic</option>
              </select>
            </div>
          </div>
          <Button className="w-full">Save Configuration</Button>
        </CardContent>
      </Card>
    </div>
  )
}
