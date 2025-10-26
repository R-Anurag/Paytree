"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Upload, ArrowRight, ArrowLeft } from "lucide-react"

type Step = "business" | "kyc" | "api" | "review"

interface FormData {
  businessName: string
  email: string
  phone: string
  website: string
  businessType: string
  country: string
  businessLicense: File | null
  ownerID: File | null
  proofOfAddress: File | null
  apiName: string
  webhookUrl: string
  notificationEmail: string
  adminNotes: string
}

const steps: { id: Step; label: string; title: string }[] = [
  { id: "business", label: "Business Info", title: "Business Information" },
  { id: "kyc", label: "KYC Documents", title: "KYC Documentation" },
  { id: "api", label: "API Setup", title: "API Configuration" },
  { id: "review", label: "Review", title: "Review & Approve" },
]

export function MerchantOnboardingForm() {
  const [currentStep, setCurrentStep] = useState<Step>("business")
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    email: "",
    phone: "",
    website: "",
    businessType: "",
    country: "",
    businessLicense: null,
    ownerID: null,
    proofOfAddress: null,
    apiName: "",
    webhookUrl: "",
    notificationEmail: "",
    adminNotes: "",
  })

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)
  const isFirstStep = currentStepIndex === 0
  const isLastStep = currentStepIndex === steps.length - 1

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (field: keyof FormData, file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }))
  }

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep(steps[currentStepIndex + 1].id)
    }
  }

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep(steps[currentStepIndex - 1].id)
    }
  }

  const handleSubmit = () => {
    console.log("Submitting merchant onboarding:", formData)
    alert("Merchant onboarding submitted successfully!")
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  onClick={() => setCurrentStep(step.id)}
                  className="flex items-center gap-3 flex-1"
                  disabled={index > currentStepIndex}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      index < currentStepIndex
                        ? "bg-green-500/20 text-green-400"
                        : index === currentStepIndex
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index < currentStepIndex ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <span className="text-sm font-semibold">{index + 1}</span>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">{step.label}</p>
                  </div>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded-full ${
                      index < currentStepIndex ? "bg-green-500/20" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Form Content */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>{steps[currentStepIndex].title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Business Info Step */}
          {currentStep === "business" && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Business Name *</label>
                <Input
                  placeholder="Enter business name"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange("businessName", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Email *</label>
                  <Input
                    type="email"
                    placeholder="contact@business.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Phone *</label>
                  <Input
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Website</label>
                  <Input
                    placeholder="https://business.com"
                    value={formData.website}
                    onChange={(e) => handleInputChange("website", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Business Type *</label>
                  <Select
                    value={formData.businessType}
                    onValueChange={(value) => handleInputChange("businessType", value)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="ecommerce">E-Commerce</SelectItem>
                      <SelectItem value="saas">SaaS</SelectItem>
                      <SelectItem value="marketplace">Marketplace</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Country *</label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* KYC Documents Step */}
          {currentStep === "kyc" && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Business License *</label>
                <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {formData.businessLicense ? formData.businessLicense.name : "Drag and drop or click to upload"}
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange("businessLicense", e.target.files?.[0] || null)}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Owner ID *</label>
                <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {formData.ownerID ? formData.ownerID.name : "Drag and drop or click to upload"}
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange("ownerID", e.target.files?.[0] || null)}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Proof of Address *</label>
                <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {formData.proofOfAddress ? formData.proofOfAddress.name : "Drag and drop or click to upload"}
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange("proofOfAddress", e.target.files?.[0] || null)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* API Setup Step */}
          {currentStep === "api" && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">API Application Name *</label>
                <Input
                  placeholder="My Payment App"
                  value={formData.apiName}
                  onChange={(e) => handleInputChange("apiName", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Webhook URL *</label>
                <Input
                  placeholder="https://api.business.com/webhooks/payments"
                  value={formData.webhookUrl}
                  onChange={(e) => handleInputChange("webhookUrl", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Notification Email *</label>
                <Input
                  type="email"
                  placeholder="notifications@business.com"
                  value={formData.notificationEmail}
                  onChange={(e) => handleInputChange("notificationEmail", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <p className="text-sm text-blue-400">
                  API credentials will be generated after approval. You'll receive them via email.
                </p>
              </div>
            </div>
          )}

          {/* Review Step */}
          {currentStep === "review" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/30 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground">Business Name</p>
                  <p className="text-sm font-medium text-foreground mt-1">{formData.businessName}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground mt-1">{formData.email}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground">Business Type</p>
                  <p className="text-sm font-medium text-foreground mt-1">{formData.businessType}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground">Country</p>
                  <p className="text-sm font-medium text-foreground mt-1">{formData.country}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Admin Notes</label>
                <Textarea
                  placeholder="Add any internal notes about this merchant..."
                  value={formData.adminNotes}
                  onChange={(e) => handleInputChange("adminNotes", e.target.value)}
                  className="mt-1"
                  rows={4}
                />
              </div>
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <p className="text-sm text-green-400">All information has been verified. Ready to approve merchant.</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={handlePrev} disabled={isFirstStep} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Previous
        </Button>
        {isLastStep ? (
          <Button onClick={handleSubmit} className="gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Approve & Create Merchant
          </Button>
        ) : (
          <Button onClick={handleNext} className="gap-2">
            Next
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
