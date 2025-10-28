"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, ArrowLeft } from "lucide-react"

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    displayName: "",
    username: "",
    bio: "",
    profileImage: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleComplete = () => {
    console.log("Onboarding complete:", formData)
    // Redirect to dashboard
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 mx-1 rounded-full transition-colors ${
                  s <= step ? "bg-cyan-500" : "bg-slate-700"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-slate-400">Step {step} of 3</p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 p-8">
          {/* Step 1: Display Name */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Welcome to paytrae!</h2>
                <p className="text-slate-400">Let's set up your profile to get started</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Display Name</label>
                <Input
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
                <p className="text-xs text-slate-400 mt-2">This is how people will see your name</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Tell people about yourself..."
                  className="w-full bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-500 rounded-md p-3 text-sm"
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* Step 2: Username */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Choose Your Username</h2>
                <p className="text-slate-400">This will be your unique paytrae URL</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">paytrae.com/</span>
                  <Input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="yourname"
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 flex-1"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">Only letters, numbers, and hyphens allowed</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <p className="text-sm text-slate-300">
                  Your link:{" "}
                  <span className="text-cyan-400 font-mono">paytrae.com/{formData.username || "yourname"}</span>
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">You're All Set!</h2>
                <p className="text-slate-400">Review your profile information</p>
              </div>

              <div className="space-y-4 bg-slate-900/50 rounded-lg p-6 border border-slate-700">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Display Name</p>
                  <p className="text-lg font-semibold">{formData.displayName || "Not set"}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Username</p>
                  <p className="text-lg font-semibold text-cyan-400">paytrae.com/{formData.username || "yourname"}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Bio</p>
                  <p className="text-sm">{formData.bio || "Not set"}</p>
                </div>
              </div>

              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
                <p className="text-sm text-cyan-300">
                  You can edit all of this later in your settings. Let's start adding links!
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <Button
              onClick={handlePrev}
              variant="outline"
              className="flex-1 border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              disabled={step === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            {step < 3 ? (
              <Button onClick={handleNext} className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white">
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
