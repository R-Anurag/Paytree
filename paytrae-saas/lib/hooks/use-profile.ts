"use client"

import { useState, useCallback } from "react"
import type { UserProfile, ProfileFormData, ProfileUpdateResponse } from "@/lib/types/profile"

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProfile = useCallback(async (username: string) => {
    setLoading(true)
    setError(null)
    try {
      // In production, this would fetch from an API
      const response = await fetch(`/api/profile/${username}`)
      if (!response.ok) throw new Error("Failed to fetch profile")
      const data = await response.json()
      setProfile(data)
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch profile"
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const updateProfile = useCallback(async (data: ProfileFormData): Promise<ProfileUpdateResponse> => {
    setLoading(true)
    setError(null)
    try {
      // In production, this would send to an API
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to update profile")
      const result = await response.json()
      setProfile(result.profile)
      return result
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update profile"
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  return { profile, loading, error, fetchProfile, updateProfile }
}
