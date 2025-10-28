"use client"

import type React from "react"
import { useState } from "react"
import type { ProfileFormData } from "@/lib/types/profile"
import { validateUsername, validateEmail, validateWebsite } from "@/lib/utils/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, MapPin, LinkIcon } from "lucide-react"

interface ProfileFormProps {
  initialData: ProfileFormData
  onSubmit: (data: ProfileFormData) => Promise<void>
  isLoading?: boolean
}

export function ProfileForm({ initialData, onSubmit, isLoading = false }: ProfileFormProps) {
  const [formData, setFormData] = useState(initialData)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    const usernameValidation = validateUsername(formData.username)
    if (!usernameValidation.valid) {
      newErrors.username = usernameValidation.error || "Invalid username"
    }

    const emailValidation = validateEmail(formData.email)
    if (!emailValidation.valid) {
      newErrors.email = emailValidation.error || "Invalid email"
    }

    if (formData.website) {
      const websiteValidation = validateWebsite(formData.website)
      if (!websiteValidation.valid) {
        newErrors.website = websiteValidation.error || "Invalid website URL"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    await onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Display Name */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
        <Input
          name="displayName"
          value={formData.displayName}
          onChange={handleChange}
          className="bg-slate-900 border-slate-700 text-white"
          placeholder="Your name"
        />
      </div>

      {/* Username */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">paytrae.com/</span>
          <Input
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={`bg-slate-900 border-slate-700 text-white flex-1 ${errors.username ? "border-red-500" : ""}`}
            placeholder="username"
          />
        </div>
        {errors.username && <p className="text-sm text-red-400 mt-1">{errors.username}</p>}
      </div>

      {/* Bio */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          placeholder="Tell us about yourself"
          rows={3}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Email
        </label>
        <Input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className={`bg-slate-900 border-slate-700 text-white ${errors.email ? "border-red-500" : ""}`}
          placeholder="your@email.com"
        />
        {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email}</p>}
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Location
        </label>
        <Input
          name="location"
          value={formData.location || ""}
          onChange={handleChange}
          className="bg-slate-900 border-slate-700 text-white"
          placeholder="City, Country"
        />
      </div>

      {/* Website */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
          <LinkIcon className="w-4 h-4" />
          Website
        </label>
        <Input
          name="website"
          value={formData.website || ""}
          onChange={handleChange}
          className={`bg-slate-900 border-slate-700 text-white ${errors.website ? "border-red-500" : ""}`}
          placeholder="https://example.com"
        />
        {errors.website && <p className="text-sm text-red-400 mt-1">{errors.website}</p>}
      </div>

      {/* Custom Domain */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Custom Domain (Optional)</label>
        <Input
          name="customDomain"
          value={formData.customDomain || ""}
          onChange={handleChange}
          className="bg-slate-900 border-slate-700 text-white"
          placeholder="example.com"
        />
        <p className="text-xs text-slate-400 mt-1">Use your own domain instead of paytrae.com</p>
      </div>

      {/* Submit Button */}
      <div className="flex gap-4 pt-4 border-t border-slate-700">
        <Button type="submit" disabled={isLoading} className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white">
          {isLoading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
