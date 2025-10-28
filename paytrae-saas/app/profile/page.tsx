"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ArrowLeft, Upload, Mail, MapPin, LinkIcon } from "lucide-react"
import { PaymentMethodCard } from "@/components/profile/payment-method-card"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    displayName: "John Doe",
    username: "johndoe",
    bio: "Creator, developer, and entrepreneur sharing my journey",
    email: "john@example.com",
    location: "San Francisco, CA",
    website: "https://johndoe.com",
    profileImage: "/profile-avatar.png",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            Back to dashboard
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            paytrae
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Profile</h1>
            <p className="text-slate-400">Manage your public profile information</p>
          </div>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? "bg-slate-700 hover:bg-slate-600" : "bg-cyan-500 hover:bg-cyan-600"}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>

        {/* Profile Card */}
        <Card className="bg-slate-800/50 border-slate-700 p-8 mb-6">
          <div className="space-y-6">
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-4">
              <img
                src={profile.profileImage || "/placeholder.svg"}
                alt={profile.displayName}
                className="w-32 h-32 rounded-full border-4 border-cyan-500/20 object-cover"
              />
              {isEditing && (
                <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-800 bg-transparent">
                  <Upload className="w-4 h-4 mr-2" />
                  Change Photo
                </Button>
              )}
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
                {isEditing ? (
                  <Input
                    name="displayName"
                    value={profile.displayName}
                    onChange={handleChange}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                ) : (
                  <p className="text-lg font-semibold">{profile.displayName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">paytrae.com/</span>
                    <Input
                      name="username"
                      value={profile.username}
                      onChange={handleChange}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                    />
                  </div>
                ) : (
                  <p className="text-slate-300">paytrae.com/{profile.username}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={profile.bio}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm"
                    rows={3}
                  />
                ) : (
                  <p className="text-slate-300">{profile.bio}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </label>
                  {isEditing ? (
                    <Input
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleChange}
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  ) : (
                    <p className="text-slate-300">{profile.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location
                  </label>
                  {isEditing ? (
                    <Input
                      name="location"
                      value={profile.location}
                      onChange={handleChange}
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  ) : (
                    <p className="text-slate-300">{profile.location}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Website
                </label>
                {isEditing ? (
                  <Input
                    name="website"
                    value={profile.website}
                    onChange={handleChange}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                ) : (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    {profile.website}
                  </a>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex gap-4 pt-4 border-t border-slate-700">
                <Button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white">Save Changes</Button>
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="outline"
                  className="flex-1 border-slate-600 text-white hover:bg-slate-800"
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </Card>

        <PaymentMethodCard />

        {/* Public Profile Link */}
        <Card className="bg-slate-800/50 border-slate-700 p-6 mt-6">
          <h3 className="font-semibold mb-4">Your Public Profile</h3>
          <div className="flex items-center justify-between bg-slate-900/50 rounded-lg p-4">
            <p className="text-slate-300 truncate">paytrae.com/{profile.username}</p>
            <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white">
              Visit
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
