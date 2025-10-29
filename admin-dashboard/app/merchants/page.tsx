"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/layout"
import { AdminMerchantDirectory } from "@/components/merchants/admin-merchant-directory"
import { MerchantDetailPanel } from "@/components/merchants/merchant-detail-panel"

export default function MerchantsPage() {
  const [selectedMerchant, setSelectedMerchant] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Merchants</h1>
            <p className="text-muted-foreground mt-1">Manage merchant accounts and lifecycle</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
          <div className="lg:col-span-2 h-full">
            <AdminMerchantDirectory onSelectMerchant={setSelectedMerchant} />
          </div>
          {selectedMerchant && (
            <div className="h-full">
              <MerchantDetailPanel merchantId={selectedMerchant} onClose={() => setSelectedMerchant(null)} />
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
