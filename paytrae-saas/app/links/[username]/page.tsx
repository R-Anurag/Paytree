"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"

interface Link {
  id: string
  title: string
  url: string
  visible: boolean
}

interface PageSettings {
  title: string
  bio: string
  backgroundColor: string
  textColor: string
  buttonStyle: "rounded" | "square" | "pill"
  buttonColor: string
  fontFamily: "sans" | "serif" | "mono"
}

const fontFamilyMap = {
  sans: "system-ui, -apple-system, sans-serif",
  serif: "Georgia, serif",
  mono: "Courier New, monospace",
}

const borderRadiusMap = {
  rounded: "8px",
  square: "0px",
  pill: "9999px",
}

// Mock data - in production, this would come from a database
const mockUserData: Record<string, { settings: PageSettings; links: Link[] }> = {
  johndoe: {
    settings: {
      title: "John Doe",
      bio: "Full-stack developer and designer",
      backgroundColor: "#0f172a",
      textColor: "#ffffff",
      buttonStyle: "rounded",
      buttonColor: "#06b6d4",
      fontFamily: "sans",
    },
    links: [
      { id: "1", title: "My Portfolio", url: "https://example.com", visible: true },
      { id: "2", title: "GitHub", url: "https://github.com", visible: true },
      { id: "3", title: "Twitter", url: "https://twitter.com", visible: true },
      { id: "4", title: "LinkedIn", url: "https://linkedin.com", visible: true },
    ],
  },
  sarahsmith: {
    settings: {
      title: "Sarah Smith",
      bio: "Product designer & creative thinker",
      backgroundColor: "#faf5f0",
      textColor: "#1f2937",
      buttonStyle: "pill",
      buttonColor: "#ec4899",
      fontFamily: "serif",
    },
    links: [
      { id: "1", title: "Design Portfolio", url: "https://example.com", visible: true },
      { id: "2", title: "Dribbble", url: "https://dribbble.com", visible: true },
      { id: "3", title: "Instagram", url: "https://instagram.com", visible: true },
    ],
  },
}

export default function PublicLinkPage() {
  const params = useParams()
  const username = params.username as string
  const userData = mockUserData[username]
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setIsLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Page Not Found</h1>
          <p className="text-slate-400">This paytrae page doesn't exist.</p>
        </div>
      </div>
    )
  }

  const { settings, links } = userData
  const visibleLinks = links.filter((l) => l.visible)

  const handleLinkClick = (linkId: string) => {
    // In production, this would send analytics data to the backend
    console.log(`[Analytics] Link clicked: ${linkId}`)
  }

  return (
    <div
      style={{
        backgroundColor: settings.backgroundColor,
        color: settings.textColor,
        fontFamily: fontFamilyMap[settings.fontFamily],
      }}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${settings.buttonColor}, transparent 50%)`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div
            style={{
              backgroundColor: settings.buttonColor,
              width: "80px",
              height: "80px",
              borderRadius: "50%",
            }}
            className="shadow-lg"
          />
        </div>

        {/* Profile Info */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">{settings.title}</h1>
          <p className="text-base sm:text-lg opacity-80">{settings.bio}</p>
        </div>

        {/* Links */}
        <div className="space-y-3 mb-8">
          {visibleLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleLinkClick(link.id)}
              style={{
                backgroundColor: settings.buttonColor,
                borderRadius: borderRadiusMap[settings.buttonStyle],
                color:
                  settings.backgroundColor === "#ffffff" ||
                  settings.backgroundColor === "#faf5f0" ||
                  settings.backgroundColor.toLowerCase() === "#f5f5f5"
                    ? "#000000"
                    : "#ffffff",
              }}
              className="block py-3 px-4 font-medium text-center transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Empty State */}
        {visibleLinks.length === 0 && (
          <div className="text-center py-8 opacity-60">
            <p>No links available yet</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center pt-8 border-t opacity-50" style={{ borderColor: settings.textColor }}>
          <p className="text-xs">
            Powered by{" "}
            <a href="/" className="hover:underline">
              paytrae
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
