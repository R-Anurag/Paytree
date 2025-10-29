"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Plus } from "lucide-react"

interface Merchant {
  id: string
  name: string
  email: string
  status: "active" | "suspended" | "pending"
  kycStatus: "approved" | "pending" | "rejected"
  volume: string
  transactions: number
  joinDate: string
}

const mockMerchants: Merchant[] = [
  {
    id: "M001",
    name: "TechStore Inc",
    email: "contact@techstore.com",
    status: "active",
    kycStatus: "approved",
    volume: "$2.4M",
    transactions: 1247,
    joinDate: "2024-01-15",
  },
  {
    id: "M002",
    name: "Digital Services Ltd",
    email: "info@digitalservices.com",
    status: "active",
    kycStatus: "approved",
    volume: "$1.8M",
    transactions: 892,
    joinDate: "2024-02-20",
  },
  {
    id: "M003",
    name: "Global Payments Co",
    email: "support@globalpay.com",
    status: "pending",
    kycStatus: "pending",
    volume: "$450K",
    transactions: 234,
    joinDate: "2024-03-10",
  },
  {
    id: "M004",
    name: "E-Commerce Plus",
    email: "hello@ecomplus.com",
    status: "active",
    kycStatus: "approved",
    volume: "$3.2M",
    transactions: 1856,
    joinDate: "2024-01-05",
  },
  {
    id: "M005",
    name: "Retail Solutions",
    email: "contact@retail.com",
    status: "suspended",
    kycStatus: "rejected",
    volume: "$800K",
    transactions: 456,
    joinDate: "2023-12-01",
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "active":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
    case "suspended":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Suspended</Badge>
    case "pending":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

function getKYCBadge(status: string) {
  switch (status) {
    case "approved":
      return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Approved</Badge>
    case "pending":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    case "rejected":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Rejected</Badge>
    default:
      return <Badge>Unknown</Badge>
  }
}

export function MerchantDirectory({ onSelectMerchant }: { onSelectMerchant: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredMerchants = mockMerchants.filter((merchant) => {
    const matchesSearch =
      merchant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      merchant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      merchant.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || merchant.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Merchant Directory</CardTitle>
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Merchant
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>

        {/* Merchant Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Merchant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">KYC</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Volume</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Transactions</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Join Date</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMerchants.map((merchant) => (
                <tr
                  key={merchant.id}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer"
                  onClick={() => onSelectMerchant(merchant.id)}
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-foreground">{merchant.name}</p>
                      <p className="text-xs text-muted-foreground">{merchant.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(merchant.status)}</td>
                  <td className="py-3 px-4">{getKYCBadge(merchant.kycStatus)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">{merchant.volume}</td>
                  <td className="py-3 px-4 text-right text-foreground">{merchant.transactions.toLocaleString()}</td>
                  <td className="py-3 px-4 text-muted-foreground">{merchant.joinDate}</td>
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
          <p className="text-sm text-muted-foreground">Showing {filteredMerchants.length} merchants</p>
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
