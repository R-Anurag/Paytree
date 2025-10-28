"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, Copy, Check } from "lucide-react"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const demoCredentials = [
    { email: "demo@paytrae.com", password: "Demo123!" },
    { email: "creator@paytrae.com", password: "Creator456!" },
    { email: "business@paytrae.com", password: "Business789!" },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Validate credentials against demo accounts
      const isValidCredential = demoCredentials.some((cred) => cred.email === email && cred.password === password)

      if (!isValidCredential) {
        setError("Invalid email or password")
        setIsLoading(false)
        return
      }

      // Store user session in localStorage
      localStorage.setItem("paytrae_user", JSON.stringify({ email }))
      localStorage.setItem("paytrae_authenticated", "true")

      // Redirect to dashboard
      window.location.href = "/dashboard"
    } catch (err) {
      setError("An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const fillDemoCredentials = (cred: { email: string; password: string }) => {
    setEmail(cred.email)
    setPassword(cred.password)
    setError("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <Card className="bg-slate-800/50 border-slate-700 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Sign In</h1>
            <p className="text-slate-400">Welcome back to paytrae</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                required
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">{error}</div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white mt-6 disabled:opacity-50"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-cyan-400 hover:text-cyan-300">
              Create one
            </Link>
          </p>
        </Card>

        <Card className="bg-slate-800/30 border-slate-700 p-6 mt-6">
          <h3 className="text-sm font-semibold mb-4 text-slate-300">Demo Credentials</h3>
          <div className="space-y-3">
            {demoCredentials.map((cred, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-mono text-cyan-400 truncate">{cred.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(cred.email, `email-${idx}`)}
                    className="p-1.5 hover:bg-slate-800 rounded transition-colors flex-shrink-0"
                  >
                    {copied === `email-${idx}` ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400">Password</p>
                    <p className="text-sm font-mono text-cyan-400 truncate">{cred.password}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(cred.password, `pass-${idx}`)}
                    className="p-1.5 hover:bg-slate-800 rounded transition-colors flex-shrink-0"
                  >
                    {copied === `pass-${idx}` ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
                <Button
                  type="button"
                  onClick={() => fillDemoCredentials(cred)}
                  size="sm"
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white text-xs"
                >
                  Use This Account
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
