"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Eye, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface LinkItem {
  id: string
  title: string
  url: string
  icon?: string
}

export default function LinkEditor({ params }: { params: { id: string } }) {
  const [links, setLinks] = useState<LinkItem[]>([
    { id: "1", title: "My Website", url: "https://example.com", icon: "🌐" },
    { id: "2", title: "Twitter", url: "https://twitter.com", icon: "𝕏" },
  ])

  const [pageTitle, setPageTitle] = useState("My Portfolio")
  const [newLink, setNewLink] = useState({ title: "", url: "" })

  const addLink = () => {
    if (newLink.title.trim() && newLink.url.trim()) {
      setLinks([
        ...links,
        {
          id: Date.now().toString(),
          title: newLink.title,
          url: newLink.url,
          icon: "🔗",
        },
      ])
      setNewLink({ title: "", url: "" })
    }
  }

  const removeLink = (id: string) => {
    setLinks(links.filter((link) => link.id !== id))
  }

  const updateLink = (id: string, field: "title" | "url", value: string) => {
    setLinks(links.map((link) => (link.id === id ? { ...link, [field]: value } : link)))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-300 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            paytrae
          </div>
          <Link href={`/myportfolio`}>
            <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Editor Panel */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h2 className="text-2xl font-bold mb-6">Edit Your Page</h2>

              {/* Page Title */}
              <div className="mb-8">
                <label className="block text-sm font-medium mb-2">Page Title</label>
                <Input
                  value={pageTitle}
                  onChange={(e) => setPageTitle(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>

              {/* Links Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Your Links</h3>
                <div className="space-y-4 mb-6">
                  {links.map((link) => (
                    <div key={link.id} className="flex gap-3 items-end">
                      <div className="flex-1">
                        <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
                        <Input
                          value={link.title}
                          onChange={(e) => updateLink(link.id, "title", e.target.value)}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                          placeholder="Link title"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs font-medium text-slate-400 mb-1">URL</label>
                        <Input
                          value={link.url}
                          onChange={(e) => updateLink(link.id, "url", e.target.value)}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                          placeholder="https://..."
                        />
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => removeLink(link.id)}
                        className="bg-red-500/20 hover:bg-red-500/30 text-red-400 border-red-500/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Add New Link */}
                <div className="space-y-3 p-4 bg-slate-700/30 rounded-lg border border-slate-700">
                  <h4 className="font-medium text-sm">Add New Link</h4>
                  <Input
                    value={newLink.title}
                    onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                    placeholder="Link title"
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                  />
                  <Input
                    value={newLink.url}
                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                    placeholder="https://..."
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                    onKeyPress={(e) => e.key === "Enter" && addLink()}
                  />
                  <Button onClick={addLink} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Link
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">Save Changes</Button>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-700 p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Preview</h3>
              <div className="bg-gradient-to-b from-slate-900 to-slate-950 rounded-lg p-6 space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mb-3"></div>
                  <h4 className="font-bold text-lg">{pageTitle}</h4>
                </div>
                <div className="space-y-2">
                  {links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded-lg p-3 text-center text-sm font-medium transition-colors"
                    >
                      {link.icon} {link.title}
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
