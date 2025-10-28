"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Eye, EyeOff } from "lucide-react"
import PagePreview from "@/components/page-preview"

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

export default function EditorPage() {
  const [links, setLinks] = useState<Link[]>([
    { id: "1", title: "My Portfolio", url: "https://example.com", visible: true },
    { id: "2", title: "GitHub", url: "https://github.com", visible: true },
    { id: "3", title: "Twitter", url: "https://twitter.com", visible: true },
  ])

  const [settings, setSettings] = useState<PageSettings>({
    title: "John Doe",
    bio: "Creator & Developer",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    buttonStyle: "rounded",
    buttonColor: "#06b6d4",
    fontFamily: "sans",
  })

  const [newLink, setNewLink] = useState({ title: "", url: "" })

  const handleAddLink = () => {
    if (newLink.title && newLink.url) {
      setLinks([...links, { id: Date.now().toString(), ...newLink, visible: true }])
      setNewLink({ title: "", url: "" })
    }
  }

  const handleDeleteLink = (id: string) => {
    setLinks(links.filter((link) => link.id !== id))
  }

  const handleToggleVisibility = (id: string) => {
    setLinks(links.map((link) => (link.id === id ? { ...link, visible: !link.visible } : link)))
  }

  const handleSettingChange = (key: keyof PageSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Page Editor</h1>
        <p className="text-slate-400">Customize your link page and manage your links</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor Panel */}
        <div className="space-y-6">
          {/* Page Settings */}
          <Card className="bg-slate-800/50 border-slate-700 p-6">
            <h2 className="text-lg font-semibold mb-4">Page Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Page Title</label>
                <Input
                  value={settings.title}
                  onChange={(e) => handleSettingChange("title", e.target.value)}
                  className="bg-slate-900 border-slate-700 text-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={settings.bio}
                  onChange={(e) => handleSettingChange("bio", e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  rows={2}
                  placeholder="Tell visitors about yourself"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Background Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={settings.backgroundColor}
                      onChange={(e) => handleSettingChange("backgroundColor", e.target.value)}
                      className="w-12 h-10 rounded-lg cursor-pointer"
                    />
                    <Input
                      value={settings.backgroundColor}
                      onChange={(e) => handleSettingChange("backgroundColor", e.target.value)}
                      className="bg-slate-900 border-slate-700 text-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Text Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={settings.textColor}
                      onChange={(e) => handleSettingChange("textColor", e.target.value)}
                      className="w-12 h-10 rounded-lg cursor-pointer"
                    />
                    <Input
                      value={settings.textColor}
                      onChange={(e) => handleSettingChange("textColor", e.target.value)}
                      className="bg-slate-900 border-slate-700 text-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Button Style</label>
                  <select
                    value={settings.buttonStyle}
                    onChange={(e) => handleSettingChange("buttonStyle", e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="rounded">Rounded</option>
                    <option value="square">Square</option>
                    <option value="pill">Pill</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Button Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={settings.buttonColor}
                      onChange={(e) => handleSettingChange("buttonColor", e.target.value)}
                      className="w-12 h-10 rounded-lg cursor-pointer"
                    />
                    <Input
                      value={settings.buttonColor}
                      onChange={(e) => handleSettingChange("buttonColor", e.target.value)}
                      className="bg-slate-900 border-slate-700 text-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Font Family</label>
                <select
                  value={settings.fontFamily}
                  onChange={(e) => handleSettingChange("fontFamily", e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="sans">Sans Serif</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Monospace</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Links Management */}
          <Card className="bg-slate-800/50 border-slate-700 p-6">
            <h2 className="text-lg font-semibold mb-4">Manage Links</h2>
            <div className="space-y-4">
              {links.map((link) => (
                <div key={link.id} className="flex items-center gap-2 p-3 bg-slate-900/50 rounded-lg">
                  <button
                    onClick={() => handleToggleVisibility(link.id)}
                    className="p-1 hover:bg-slate-700 rounded transition-colors text-slate-400 hover:text-white"
                  >
                    {link.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{link.title}</p>
                    <p className="text-xs text-slate-400 truncate">{link.url}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteLink(link.id)}
                    className="p-1 hover:bg-red-500/20 rounded transition-colors text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              <div className="pt-4 border-t border-slate-700 space-y-3">
                <Input
                  value={newLink.title}
                  onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                  placeholder="Link title"
                  className="bg-slate-900 border-slate-700 text-white text-sm"
                />
                <Input
                  value={newLink.url}
                  onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                  placeholder="https://example.com"
                  className="bg-slate-900 border-slate-700 text-white text-sm"
                />
                <Button onClick={handleAddLink} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Link
                </Button>
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-base py-6">Publish Changes</Button>
        </div>

        {/* Preview Panel */}
        <div className="hidden lg:block sticky top-8">
          <Card className="bg-slate-800/50 border-slate-700 p-4">
            <h2 className="text-lg font-semibold mb-4">Live Preview</h2>
            <div className="bg-white rounded-lg overflow-hidden shadow-2xl" style={{ aspectRatio: "9/16" }}>
              <PagePreview settings={settings} links={links.filter((l) => l.visible)} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
