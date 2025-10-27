"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { AdminTransactionTable } from "@/components/transactions/admin-transaction-table"
import { AdminPlatformStats } from "@/components/dashboard/admin-platform-stats"
import { TransactionDetailModal } from "@/components/transactions/transaction-detail-modal"

export default function TransactionsPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground mt-1">Monitor and manage all payment transactions across all merchants</p>
          </div>
        </div>

        <AdminPlatformStats />
        <AdminTransactionTable onSelectTransaction={setSelectedTransaction} />

        {selectedTransaction && (
          <TransactionDetailModal transactionId={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
        )}
      </div>
    </DashboardLayout>
  )
}
