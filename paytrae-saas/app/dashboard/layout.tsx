"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, LogOut, Settings, BarChart3, Link2, UserIcon } from "lucide-react"

interface DashboardUser {
  name: string
  email: string
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setIsSidebarOpen] = useState(false)
  const [user, setUser] = useState<DashboardUser | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userSession = localStorage.getItem("user")
    if (userSession) {
      try {
        const userData = JSON.parse(userSession)
        setUser(userData)
      } catch (error) {
        console.error("Failed to parse user data:", error)
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userSession")
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Mobile Header */}
      <div className="lg:hidden border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            paytrae
          </div>
          <button
            onClick={() => setIsSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 w-64 bg-slate-900/50 border-r border-slate-800 backdrop-blur-sm transition-transform duration-300 z-30 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="p-6 space-y-8">
            {/* Logo */}
            <div className="hidden lg:block text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              paytrae
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              <Link href="/dashboard/profile">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <UserIcon className="w-4 h-4 mr-3" />
                  Profile
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <Link2 className="w-4 h-4 mr-3" />
                  My Links
                </Button>
              </Link>
              <Link href="/dashboard/analytics">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <BarChart3 className="w-4 h-4 mr-3" />
                  Analytics
                </Button>
              </Link>
              <Link href="/dashboard/settings">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <Settings className="w-4 h-4 mr-3" />
                  Settings
                </Button>
              </Link>
            </nav>

            {/* Logout */}
            <div className="pt-8 border-t border-slate-800">
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-slate-800"
              >
                <LogOut className="w-4 h-4 mr-3" />
                Sign Out
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full lg:w-auto">{children}</main>
      </div>
    </div>
  )
}
