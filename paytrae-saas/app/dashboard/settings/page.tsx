"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    username: "johndoe",
    email: "john@example.com",
    displayName: "John Doe",
    bio: "Creator and developer",
    customDomain: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account and page settings</p>
      </div>

      {/* Profile Settings */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <Input
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="bg-slate-900 border-slate-700 text-white"
              disabled
            />
            <p className="text-xs text-slate-400 mt-1">Your unique paytrae URL: paytrae.com/{formData.username}</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Display Name</label>
            <Input
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              className="bg-slate-900 border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="bg-slate-900 border-slate-700 text-white"
            />
          </div>
        </div>
      </Card>

      {/* Domain Settings */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-6">Custom Domain</h2>
        <div>
          <label className="block text-sm font-medium mb-2">Custom Domain (Optional)</label>
          <Input
            name="customDomain"
            placeholder="example.com"
            value={formData.customDomain}
            onChange={handleChange}
            className="bg-slate-900 border-slate-700 text-white"
          />
          <p className="text-xs text-slate-400 mt-1">Use your own domain instead of paytrae.com</p>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Save Changes</Button>
        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent">
          Cancel
        </Button>
      </div>
    </div>
  )
}
