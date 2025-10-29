"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { AdminTransactionTable } from "@/components/transactions/admin-transaction-table"
import { AdminPlatformStats } from "@/components/dashboard/admin-platform-stats"
import { TransactionDetailModal } from "@/components/transactions/transaction-detail-modal"
import { TransactionVolumeChart } from "@/components/analytics/transaction-volume-chart-new"
import { PaymentMethodDistribution } from "@/components/analytics/payment-method-distribution-new"
import { TransactionProvider } from "@/context/TransactionContext"

export default function TransactionsPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  return (
    <TransactionProvider>
      <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground mt-1">Monitor and manage all payment transactions across all merchants</p>
          </div>
        </div>

        <AdminPlatformStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TransactionVolumeChart />
          <PaymentMethodDistribution />
        </div>
        
        <AdminTransactionTable onSelectTransaction={setSelectedTransaction} />

        {selectedTransaction && (
          <TransactionDetailModal transactionId={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
        )}
      </div>
      </DashboardLayout>
    </TransactionProvider>
  )
}
