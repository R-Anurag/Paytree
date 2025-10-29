import type { CSSProperties } from "react"
import { PaymentSummary } from "@/components/payment/payment-summary"
import { CheckoutCard } from "@/components/payment/checkout-card"

export default function Page() {
  const brandTheme = {
    // primary brand blue and its readable foreground
    // Using OKLCH for accurate contrast
    ["--primary" as unknown as string]: "oklch(0.67 0.22 255)",
    ["--primary-foreground" as unknown as string]: "oklch(0.99 0.02 255)",
    // subtle muted background for sections
    ["--muted" as unknown as string]: "oklch(0.97 0 0)",
    ["--muted-foreground" as unknown as string]: "oklch(0.45 0 0)",
  } as CSSProperties

  // Get URL parameters for dynamic content
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
  const merchantName = urlParams?.get('merchant') || "MERCHANT"
  const amount = urlParams?.get('amount') || "5.00"
  const purpose = urlParams?.get('purpose') || "Payment"

  return (
    <main className="min-h-dvh w-full flex items-start justify-center p-4 md:p-8" style={brandTheme}>
      <div className="mx-auto w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PaymentSummary merchant={merchantName} purpose={purpose} receipt="1234" currency="USD" amountDisplay={`$${amount}`} />
          <CheckoutCard name={merchantName} amount={`$${amount}`} defaultCountryCode="+1" />
        </div>

        {/* Informational footer */}
        <div className="mt-8 rounded-lg border bg-card text-muted-foreground p-4 text-sm">
          <div className="font-medium text-foreground">Secure payments</div>
          <p className="mt-1">Supports UPI, Visa, RuPay, and more. Please report any suspicious links.</p>
        </div>
      </div>
    </main>
  )
}
