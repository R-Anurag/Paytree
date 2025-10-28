"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, AlertCircle } from "lucide-react"

export default function BillingPage() {
  const currentPlan = {
    name: "Pro",
    price: 9,
    period: "month",
    status: "active",
    nextBillingDate: "2025-11-28",
    features: [
      "Unlimited links",
      "Advanced customization",
      "Advanced analytics",
      "Custom domain support",
      "Priority email support",
    ],
  }

  const billingHistory = [
    { date: "2025-10-28", amount: 9.0, status: "Paid", invoice: "#INV-001" },
    { date: "2025-09-28", amount: 9.0, status: "Paid", invoice: "#INV-002" },
    { date: "2025-08-28", amount: 9.0, status: "Paid", invoice: "#INV-003" },
  ]

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Billing & Subscription</h1>
        <p className="text-slate-400">Manage your subscription and payment methods</p>
      </div>

      {/* Current Plan */}
      <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20 p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">{currentPlan.name} Plan</h2>
            <p className="text-slate-400">
              ${currentPlan.price}/{currentPlan.period} • Next billing: {currentPlan.nextBillingDate}
            </p>
          </div>
          <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
            {currentPlan.status.charAt(0).toUpperCase() + currentPlan.status.slice(1)}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold mb-4">Included Features</h3>
            <ul className="space-y-2">
              {currentPlan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white">Change Plan</Button>
            <Button variant="outline" className="w-full border-slate-600 text-white hover:bg-slate-800 bg-transparent">
              Cancel Subscription
            </Button>
          </div>
        </div>
      </Card>

      {/* Payment Method */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
        <div className="bg-slate-900/50 rounded-lg p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
              VISA
            </div>
            <div>
              <p className="font-semibold">Visa ending in 4242</p>
              <p className="text-sm text-slate-400">Expires 12/26</p>
            </div>
          </div>
          <Button size="sm" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 bg-transparent">
            Update
          </Button>
        </div>
        <p className="text-xs text-slate-400">Your payment method is secure and encrypted</p>
      </Card>

      {/* Billing History */}
      <Card className="bg-slate-800/50 border-slate-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Billing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-slate-300">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-300">Invoice</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-300">Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-300">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-900/30 transition-colors">
                  <td className="py-3 px-4">{item.date}</td>
                  <td className="py-3 px-4 text-cyan-400">{item.invoice}</td>
                  <td className="py-3 px-4">${item.amount.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Button size="sm" variant="ghost" className="text-cyan-400 hover:text-cyan-300 h-auto p-0">
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Billing Alert */}
      <div className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-blue-300 mb-1">Billing Information</p>
          <p className="text-sm text-blue-200">
            Your subscription will automatically renew on {currentPlan.nextBillingDate}. You can cancel anytime before
            the renewal date.
          </p>
        </div>
      </div>
    </div>
  )
}
