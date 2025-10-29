"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  LinkIcon,
  Smartphone,
  QrCode,
  ShoppingBag,
  Settings,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";

const navigationItems = [
  { icon: LayoutDashboard, label: "Home", href: "/home" },
  { icon: ArrowLeftRight, label: "Transactions", href: "/transactions" },
  
];

const paymentProducts = [
  { icon: LinkIcon, label: "PayTree Links", href: "/payment-links" },
  { icon: Smartphone, label: "PayTree.Network/@id", href: "/paytree-me" },
  { icon: QrCode, label: "QR Codes", href: "/qr-codes" },
];

const specialProducts = [
  { icon: ShoppingBag, label: "PayTree Store", href: "/store", isNew: true },
];

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (res.ok) {
        router.replace("/login"); // redirect to login page
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const isActiveLink = (href: string) => pathname?.startsWith(href);

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">P</span>
          </div>
          <span className="font-semibold text-lg text-sidebar-foreground">
            paytree
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {navigationItems.map((item) => (
            <Link key={item.label} href={item.href}>
              <Button
                variant={isActiveLink(item.href) ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  isActiveLink(item.href)
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className="mt-6 px-3">
          <div className="px-3 mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Payment Products
            </span>
          </div>
          <div className="space-y-1">
            {paymentProducts.map((item) => (
              <Link key={item.label} href={item.href}>
                <Button
                  variant={isActiveLink(item.href) ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActiveLink(item.href)
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            ))}
            
            {/* Special liquid glass e-commerce option */}
            {specialProducts.map((item) => (
              <Link key={item.label} href={item.href}>
                <div className="relative overflow-hidden rounded-lg">
                  {/* Liquid glass background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-800/90 via-blue-900/80 to-purple-900/90 backdrop-blur-sm rounded-lg"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/15 to-cyan-600/20 rounded-lg"></div>
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent animate-pulse"></div>
                  
                  <Button
                    variant={isActiveLink(item.href) ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 relative z-10 border border-blue-500/30 bg-transparent hover:bg-slate-700/50 text-white font-medium shadow-lg",
                      isActiveLink(item.href)
                        ? "bg-slate-700/60 text-white"
                        : "text-white"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    {item.isNew && (
                      <span className="ml-auto px-2 py-0.5 text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium shadow-md">
                        NEW
                      </span>
                    )}
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Account & Settings */}
        <div className="mt-6 px-3">
          <Link href="/settings">
            <Button
              variant={isActiveLink("/settings") ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                isActiveLink("/settings")
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground"
              )}
            >
              <Settings className="h-4 w-4" />
              Account & Settings
            </Button>
          </Link>
        </div>

        <div className="mt-auto px-3 py-4">
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start gap-3 text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </nav>
    </aside>
  );
}
