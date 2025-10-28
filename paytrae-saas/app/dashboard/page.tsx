"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Edit2, Trash2, Eye, Copy, Link2 } from "lucide-react"

interface Link {
  id: string
  title: string
  url: string
  clicks: number
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [links, setLinks] = useState<Link[]>([
    {
      id: "1",
      title: "My Portfolio",
      url: "https://example.com/portfolio",
      clicks: 234,
      createdAt: "2025-01-15",
    },
    {
      id: "2",
      title: "GitHub Profile",
      url: "https://github.com/example",
      clicks: 156,
      createdAt: "2025-01-10",
    },
    {
      id: "3",
      title: "Twitter",
      url: "https://twitter.com/example",
      clicks: 89,
      createdAt: "2025-01-05",
    },
  ])

  const handleDelete = (id: string) => {
    setLinks(links.filter((link) => link.id !== id))
  }

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url)
  }

  const handleAddLink = () => {
    router.push("/dashboard/add-link")
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Links</h1>
          <p className="text-slate-400">Manage and track all your links in one place</p>
        </div>
        <Button onClick={handleAddLink} className="bg-cyan-500 hover:bg-cyan-600 text-white w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Add New Link
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <p className="text-slate-400 text-sm mb-2">Total Links</p>
          <p className="text-3xl font-bold">{links.length}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <p className="text-slate-400 text-sm mb-2">Total Clicks</p>
          <p className="text-3xl font-bold">{links.reduce((sum, link) => sum + link.clicks, 0)}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <p className="text-slate-400 text-sm mb-2">Page Views</p>
          <p className="text-3xl font-bold">1,247</p>
        </Card>
      </div>

      {/* Links Table */}
      <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">URL</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Clicks</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Created</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.id} className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{link.title}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 truncate max-w-xs">{link.url}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-medium">
                      {link.clicks}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{link.createdAt}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleCopy(link.url)}
                        className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                        title="Copy URL"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-slate-400 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {links.length === 0 && (
          <div className="p-12 text-center">
            <Link2 className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No links yet</h3>
            <p className="text-slate-400 mb-6">Create your first link to get started</p>
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Link
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
