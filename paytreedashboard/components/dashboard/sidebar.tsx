"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  Users,
  CreditCard,
  DollarSign,
  CheckSquare,
  Headphones,
  TrendingUp,
  Settings,
  Shield,
  Activity,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"

interface MenuItem {
  label: string
  href?: string
  icon: React.ReactNode
  submenu?: MenuItem[]
}

const menuItems: MenuItem[] = [
  { label: "Dashboard", href: "/", icon: <BarChart3 className="w-5 h-5" /> },
  {
    label: "Merchants",
    icon: <Users className="w-5 h-5" />,
    submenu: [
      { label: "All Merchants", href: "/merchants" },
      { label: "Onboarding", href: "/merchants/onboarding" },
      { label: "Settings", href: "/merchants/settings" },
    ],
  },
  {
    label: "Transactions",
    icon: <CreditCard className="w-5 h-5" />,
    submenu: [
      { label: "All Transactions", href: "/transactions" },
      { label: "Pending", href: "/transactions?status=pending" },
      { label: "Failed", href: "/transactions?status=failed" },
      { label: "Reconciliation", href: "/transactions/reconciliation" },
    ],
  },
  {
    label: "Settlements",
    icon: <DollarSign className="w-5 h-5" />,
    submenu: [
      { label: "Pending Payouts", href: "/settlements" },
      { label: "History", href: "/settlements/history" },
      { label: "Configuration", href: "/settlements/config" },
    ],
  },
  {
    label: "Compliance",
    icon: <CheckSquare className="w-5 h-5" />,
    submenu: [
      { label: "KYC Review", href: "/compliance" },
      { label: "Document Verification", href: "/compliance/documents" },
      { label: "AML Monitoring", href: "/compliance/aml" },
    ],
  },
  {
    label: "Support",
    icon: <Headphones className="w-5 h-5" />,
    submenu: [
      { label: "All Tickets", href: "/support" },
      { label: "My Tickets", href: "/support/my-tickets" },
      { label: "Knowledge Base", href: "/support/kb" },
    ],
  },
  {
    label: "Analytics",
    icon: <TrendingUp className="w-5 h-5" />,
    submenu: [
      { label: "Business Intelligence", href: "/analytics" },
      { label: "Reports", href: "/analytics/reports" },
      { label: "Data Export", href: "/analytics/export" },
    ],
  },
  {
    label: "Access Control",
    icon: <Shield className="w-5 h-5" />,
    href: "/access-control",
  },
  {
    label: "System Health",
    icon: <Activity className="w-5 h-5" />,
    href: "/system-health",
  },
  {
    label: "Settings",
    icon: <Settings className="w-5 h-5" />,
    submenu: [
      { label: "Platform Settings", href: "/settings" },
      { label: "Users & Roles", href: "/settings/users" },
      { label: "Audit Logs", href: "/settings/audit" },
    ],
  },
]

function SidebarMenuItems({
  items,
  open,
  pathname,
}: {
  items: MenuItem[]
  open: boolean
  pathname: string
}) {
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
  }

  return (
    <>
      {items.map((item) => {
        const isActive = item.href === pathname
        const isExpanded = expandedItems.includes(item.label)
        const hasSubmenu = item.submenu && item.submenu.length > 0

        return (
          <div key={item.label}>
            {hasSubmenu ? (
              <button
                onClick={() => toggleExpand(item.label)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isExpanded ? "bg-sidebar-accent" : "hover:bg-sidebar-accent/50",
                  "text-sidebar-foreground",
                )}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {open && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-180")} />
                  </>
                )}
              </button>
            ) : (
              <Link
                href={item.href || "#"}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent",
                )}
                title={!open ? item.label : undefined}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {open && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            )}

            {hasSubmenu && isExpanded && open && (
              <div className="ml-6 mt-1 space-y-1 border-l border-sidebar-border pl-3">
                {item.submenu!.map((subitem) => {
                  const isSubActive = subitem.href === pathname
                  return (
                    <Link
                      key={subitem.label}
                      href={subitem.href || "#"}
                      className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors",
                        isSubActive
                          ? "bg-sidebar-primary/20 text-sidebar-primary-foreground"
                          : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/30",
                      )}
                    >
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {subitem.label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </>
  )
}

export function Sidebar({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col",
        open ? "w-64" : "w-20",
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {open && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-sm">PT</span>
            </div>
            <span className="font-bold text-sidebar-foreground">Pay Trae</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1 hover:bg-sidebar-accent rounded-lg transition-colors"
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        >
          {open ? (
            <ChevronLeft className="w-5 h-5 text-sidebar-foreground" />
          ) : (
            <ChevronRight className="w-5 h-5 text-sidebar-foreground" />
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <SidebarMenuItems items={menuItems} open={open} pathname={pathname} />
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className={cn("text-xs text-sidebar-foreground/60", !open && "text-center")}>
          {open ? "v1.0.0" : "1.0"}
        </div>
      </div>
    </aside>
  )
}
