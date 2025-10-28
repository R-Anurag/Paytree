"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, ArrowLeft } from "lucide-react"

export default function AddLinkPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    description: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Store in localStorage (mock implementation)
    const links = JSON.parse(localStorage.getItem("userLinks") || "[]")
    links.push({
      id: Date.now().toString(),
      ...formData,
      clicks: 0,
      createdAt: new Date().toISOString().split("T")[0],
    })
    localStorage.setItem("userLinks", JSON.stringify(links))

    setIsLoading(false)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Main Content */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Add New Link</h1>
          <p className="text-slate-400 text-lg">Create a new link to share with your audience</p>
        </div>

        {/* Add Link Button - Featured */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-full p-1 shadow-lg shadow-cyan-500/50">
            <button className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-full flex items-center gap-3 transition-all transform hover:scale-105 shadow-lg">
              <Plus className="w-6 h-6" />
              <span className="text-lg">Add New Link</span>
            </button>
          </div>
        </div>

        {/* Form Card */}
        <Card className="bg-slate-800/50 border-slate-700 p-8 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Link Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-semibold mb-3 text-white">
                Link Title
              </label>
              <Input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., My Portfolio, GitHub, Twitter"
                className="bg-slate-900 border-slate-600 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-cyan-500"
                required
              />
              <p className="text-xs text-slate-400 mt-2">Give your link a descriptive name</p>
            </div>

            {/* Link URL */}
            <div>
              <label htmlFor="url" className="block text-sm font-semibold mb-3 text-white">
                Link URL
              </label>
              <Input
                id="url"
                name="url"
                type="url"
                value={formData.url}
                onChange={handleChange}
                placeholder="https://example.com"
                className="bg-slate-900 border-slate-600 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-cyan-500"
                required
              />
              <p className="text-xs text-slate-400 mt-2">Include the full URL with https://</p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-semibold mb-3 text-white">
                Description (Optional)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a brief description for this link"
                rows={3}
                className="w-full bg-slate-900 border border-slate-600 text-white placeholder-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-colors"
              />
              <p className="text-xs text-slate-400 mt-2">Help your audience understand where this link goes</p>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                onClick={() => router.back()}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold"
              >
                {isLoading ? "Creating..." : "Create Link"}
              </Button>
            </div>
          </form>
        </Card>

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
            <div className="text-2xl mb-3">🎯</div>
            <h3 className="font-semibold mb-2">Be Descriptive</h3>
            <p className="text-sm text-slate-400">Use clear titles so visitors know where each link leads</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
            <div className="text-2xl mb-3">🔗</div>
            <h3 className="font-semibold mb-2">Valid URLs</h3>
            <p className="text-sm text-slate-400">Make sure URLs are correct and include https://</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="font-semibold mb-2">Track Performance</h3>
            <p className="text-sm text-slate-400">Monitor clicks and engagement for each link</p>
          </div>
        </div>
      </div>
    </div>
  )
}
