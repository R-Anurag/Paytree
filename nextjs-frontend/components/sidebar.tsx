"use client"

import Link from "next/link"
import { LayoutDashboard, ArrowLeftRight, TrendingUp, LinkIcon, Smartphone, QrCode, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigationItems = [
  { icon: LayoutDashboard, label: "Home", href: "/" },
  { icon: ArrowLeftRight, label: "Transactions", href: "/transactions" },
  { icon: TrendingUp, label: "Settlements", href: "/settlements" },
]

const paymentProducts = [
  { icon: LinkIcon, label: "Payment Links", href: "/payment-links" },
  { icon: Smartphone, label: "PayTrae.me Link", href: "/paytrae-me" },
  { icon: QrCode, label: "QR Codes", href: "/qr-codes" },
]

export function Sidebar({
  active = "Transactions",
}: {
  active?:
    | "Home"
    | "Transactions"
    | "Settlements"
    | "Payment Links"
    | "PayTrae.me Link"
    | "QR Codes"
    | "Account & Settings"
}) {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">P</span>
          </div>
          <span className="font-semibold text-lg text-sidebar-foreground">pay trae</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {navigationItems.map((item) => {
            const isActive = item.label === active
            return (
              <Link key={item.label} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </div>

        <div className="mt-6 px-3">
          <div className="px-3 mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Payment Products</span>
          </div>
          <div className="space-y-1">
            {paymentProducts.map((item) => {
              const isActive = item.label === active
              return (
                <Link key={item.label} href={item.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 text-sidebar-foreground",
                      isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Account & Settings */}
        <div className="mt-6 px-3">
          {(() => {
            const isActive = active === "Account & Settings"
            return (
              <Link href="/settings">
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 text-sidebar-foreground",
                    isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                >
                  <Settings className="h-4 w-4" />
                  Account & Settings
                </Button>
              </Link>
            )
          })()}
        </div>
      </nav>
    </aside>
  )
}
