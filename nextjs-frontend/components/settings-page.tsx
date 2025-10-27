"use client"

import type React from "react"

import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Building2, DollarSign, Landmark, Bell, ShoppingCart, CreditCard, Monitor } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Account & Settings" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* top profile card */}
            <ProfileCard />

            {/* expanded settings grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <SettingsCard
                title="Payment methods"
                icon={<CreditCard className="h-4 w-4 text-primary" />}
                links={[
                  ["Cards", "#"],
                  ["UPI/QR", "#"],
                  ["Netbanking", "#"],
                  ["EMI", "#"],
                  ["Wallet", "#"],
                  ["Pay Later", "#"],
                  ["International payments", "#"],
                ]}
              />
              <SettingsCard
                title="Website and app settings"
                icon={<Monitor className="h-4 w-4 text-primary" />}
                links={[
                  ["Business website detail", "#"],
                  ["API keys", "#"],
                  ["Webhooks", "#"],
                ]}
              />

              {/* existing sections retained */}
              <SettingsCard
                title="Business settings"
                icon={<Building2 className="h-4 w-4 text-primary" />}
                links={[
                  ["Account details", "#"],
                  ["Business details", "#"],
                  ["GST details", "#"],
                  ["Customer support details", "#"],
                  ["Activation details", "#"],
                  ["Manage team", "#"],
                  ["Support tickets", "#"],
                ]}
              />
              <SettingsCard
                title="Payments and refunds"
                icon={<DollarSign className="h-4 w-4 text-primary" />}
                links={[
                  ["Balances", "#"],
                  ["Credits", "#"],
                  ["Reminders", "#"],
                  ["Transaction limits", "#"],
                  ["Fee bearer", "#"],
                  ["Capture and refund settings", "#"],
                ]}
              />
              <SettingsCard
                title="Bank accounts and settlements"
                icon={<Landmark className="h-4 w-4 text-primary" />}
                links={[
                  ["Bank account details", "#"],
                  ["Settlement details", "#"],
                ]}
              />
              <SettingsCard
                title="Notification settings"
                icon={<Bell className="h-4 w-4 text-primary" />}
                links={[
                  ["Email", "#"],
                  ["SMS", "#"],
                  ["WhatsApp", "#"],
                ]}
              />
              <SettingsCard
                title="Checkout settings"
                icon={<ShoppingCart className="h-4 w-4 text-primary" />}
                links={[
                  ["Checkout Styling", "#"],
                  ["Checkout Features", "#"],
                ]}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function SettingsCard({
  title,
  icon,
  links,
}: {
  title: string
  icon: React.ReactNode
  links: [string, string][]
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">{icon}</div>
        <h3 className="text-lg font-medium">{title}</h3>
      </div>

      <div className="mt-4 h-px w-full bg-border" />

      <ul className="mt-3 space-y-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-primary hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}

// ProfileCard to render the "Your profile" panel
function ProfileCard() {
  return (
    <Card className="p-5">
      <h2 className="text-base font-medium mb-4">Your profile</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="col-span-2 flex items-center gap-4">
          <div className="h-16 w-16 rounded-md bg-primary/10 text-primary flex items-center justify-center text-2xl font-semibold">
            A
          </div>
          <div>
            <div className="text-sm font-medium">Aneesh</div>
            <div className="text-xs text-muted-foreground">Owner</div>
            <div className="mt-2 text-xs text-muted-foreground">
              Merchant ID <span className="font-mono">RPNmTldY5OhhcC</span>
            </div>
          </div>
        </div>
        <div className="col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProfileField label="Phone number" value="+91 9535 475154" action="Edit" />
          <ProfileField label="Login email" value="prabhuaneeshr@gmail.com" action="Edit" />
          <ProfileField label="Password" value="••••••••••" action="Edit" />
          <ProfileField label="2-step verification" value="—" action="Edit" />
        </div>
      </div>
    </Card>
  )
}

function ProfileField({ label, value, action }: { label: string; value: string; action?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm">{value}</div>
      </div>
      {action ? (
        <button className="text-xs text-primary hover:underline" type="button" aria-label={`${action} ${label}`}>
          {action}
        </button>
      ) : null}
    </div>
  )
}
