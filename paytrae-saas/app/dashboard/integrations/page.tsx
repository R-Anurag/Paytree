"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Plus } from "lucide-react"

export default function IntegrationsPage() {
  const integrations = [
    {
      name: "Google Analytics",
      description: "Track detailed analytics and user behavior",
      icon: "📊",
      connected: true,
      status: "Connected",
    },
    {
      name: "Slack",
      description: "Get notifications for new link clicks",
      icon: "💬",
      connected: false,
      status: "Not Connected",
    },
    {
      name: "Zapier",
      description: "Automate workflows with 1000+ apps",
      icon: "⚡",
      connected: false,
      status: "Not Connected",
    },
    {
      name: "Discord",
      description: "Send link analytics to your Discord server",
      icon: "🎮",
      connected: false,
      status: "Not Connected",
    },
    {
      name: "Mailchimp",
      description: "Sync subscribers and send campaigns",
      icon: "📧",
      connected: true,
      status: "Connected",
    },
    {
      name: "Stripe",
      description: "Accept payments directly from your links",
      icon: "💳",
      connected: false,
      status: "Not Connected",
    },
  ]

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Integrations</h1>
        <p className="text-slate-400">Connect paytrae with your favorite tools and services</p>
      </div>

      {/* Integrations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {integrations.map((integration, idx) => (
          <Card key={idx} className="bg-slate-800/50 border-slate-700 p-6 hover:border-slate-600 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="text-3xl">{integration.icon}</div>
                <div>
                  <h3 className="font-semibold text-lg">{integration.name}</h3>
                  <p className="text-sm text-slate-400">{integration.description}</p>
                </div>
              </div>
              {integration.connected && <Check className="w-5 h-5 text-green-400 flex-shrink-0" />}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-700">
              <span className={`text-sm font-semibold ${integration.connected ? "text-green-400" : "text-slate-400"}`}>
                {integration.status}
              </span>
              <Button
                size="sm"
                className={
                  integration.connected
                    ? "bg-slate-700 hover:bg-slate-600 text-white"
                    : "bg-cyan-500 hover:bg-cyan-600 text-white"
                }
              >
                {integration.connected ? "Manage" : <Plus className="w-4 h-4 mr-1" />}
                {integration.connected ? "" : "Connect"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Coming Soon */}
      <Card className="bg-slate-800/50 border-slate-700 p-8 mt-8 text-center">
        <h3 className="text-xl font-bold mb-2">More Integrations Coming Soon</h3>
        <p className="text-slate-400 mb-6">
          We're constantly adding new integrations. Let us know what you'd like to see!
        </p>
        <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Request Integration</Button>
      </Card>
    </div>
  )
}
