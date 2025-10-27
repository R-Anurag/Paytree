import { DashboardLayout } from "@/components/dashboard/layout"
import { AdminPlatformStats } from "@/components/dashboard/admin-platform-stats"
import {
  TransactionVolumeChart,
  PaymentMethodChart,
  GeographicDistributionChart,
} from "@/components/dashboard/analytics-charts"
import { LiveActivityFeed } from "@/components/dashboard/live-activity-feed"

export default function DashboardPage() {
  return (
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
          <PaymentMethodChart />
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
  )
}
