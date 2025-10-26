"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { TransactionTable } from "@/components/transactions/transaction-table"
import { TransactionDetailModal } from "@/components/transactions/transaction-detail-modal"

export default function TransactionsPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground mt-1">Monitor and manage all payment transactions</p>
          </div>
        </div>

        <TransactionTable onSelectTransaction={setSelectedTransaction} />

        {selectedTransaction && (
          <TransactionDetailModal transactionId={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
        )}
      </div>
    </DashboardLayout>
  )
}
