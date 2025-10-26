"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { MerchantOnboardingForm } from "@/components/merchants/onboarding-form"

export default function MerchantOnboardingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Merchant Onboarding</h1>
          <p className="text-muted-foreground mt-1">Register and configure new merchants</p>
        </div>
        <MerchantOnboardingForm />
      </div>
    </DashboardLayout>
  )
}
