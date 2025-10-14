"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { OverviewCards } from "@/components/overview-cards"
import { TransactionsTable } from "@/components/transactions-table"
import { OrdersTable } from "@/components/orders-table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, ChevronDown } from "lucide-react"

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState<"payments" | "orders">("payments")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Transactions" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Overview Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-medium text-foreground">Overview</h2>
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Today
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="link" className="text-primary">
                Documentation →
              </Button>
            </div>

            <OverviewCards />

            {/* Tabs Section */}
            <div className="border-b border-border">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab("payments")}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "payments"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Payments
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "orders"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Orders
                </button>
              </div>
            </div>

            {/* Filters Section */}
            <div className="flex flex-wrap gap-3 items-center">
              <Select defaultValue="7days">
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Status: All</SelectItem>
                  <SelectItem value="captured">Captured</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[180px] bg-secondary">
                  <SelectValue placeholder="Payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Payment method: All</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="netbanking">Netbanking</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="wallet">Wallet</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex-1 flex gap-2 min-w-[300px]">
                <Select defaultValue="payment_id">
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Search by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment_id">Payment ID</SelectItem>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="amount">Amount</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative flex-1">
                  <Input placeholder="Search" className="pr-10" />
                  <Button size="sm" className="absolute right-0 top-0 h-full rounded-l-none">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Table Section */}
            {activeTab === "payments" ? <TransactionsTable /> : <OrdersTable />}
          </div>
        </main>
      </div>
    </div>
  )
}
