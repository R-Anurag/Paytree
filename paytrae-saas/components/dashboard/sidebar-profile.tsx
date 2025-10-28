"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProfileProps {
  user?: {
    name: string
    email: string
    avatar?: string
  }
}

export function SidebarProfile({ user }: SidebarProfileProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const initials = user?.name ? getInitials(user.name) : "U"

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-semibold text-white">
          {initials}
        </div>
        <div className="flex-1 text-left min-w-0">
          <div className="text-sm font-medium text-white truncate">{user?.name || "User"}</div>
          <div className="text-xs text-slate-400 truncate">{user?.email || "user@paytrae.com"}</div>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-50">
          <Link href="/profile" onClick={() => setIsOpen(false)}>
            <Button
              variant="ghost"
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700 rounded-none first:rounded-t-lg"
            >
              <User className="w-4 h-4 mr-2" />
              View Profile
            </Button>
          </Link>
          <Link href="/dashboard/settings" onClick={() => setIsOpen(false)}>
            <Button
              variant="ghost"
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700 rounded-none last:rounded-b-lg"
            >
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
