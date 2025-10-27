"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { TransactionReconciliation } from "@/components/transactions/transaction-reconciliation"

export default function ReconciliationPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payment Reconciliation</h1>
          <p className="text-muted-foreground mt-1">Match and reconcile transactions with settlements</p>
        </div>
        <TransactionReconciliation />
      </div>
    </DashboardLayout>
  )
}
