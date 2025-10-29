import { DashboardLayout } from "@/components/dashboard/layout"
import { AdminPlatformStats } from "@/components/dashboard/admin-platform-stats"
import { TransactionVolumeChart } from "@/components/analytics/transaction-volume-chart-new"
import { PaymentMethodDistribution } from "@/components/analytics/payment-method-distribution-new"
import { TransactionProvider } from "@/context/TransactionContext"

export default function DashboardPage() {
  return (
    <TransactionProvider>
      <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Real-time platform overview and analytics</p>
          </div>
        </div>

        {/* Platform Stats */}
        <AdminPlatformStats />

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TransactionVolumeChart />
          <PaymentMethodDistribution />
        </div>

        {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
             <GeographicDistributionChart /> 
          </div>
          <div>
            <LiveActivityFeed />
          </div>
        </div> */}
      </div>
      </DashboardLayout>
    </TransactionProvider>
  )
}
