"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CreditCard, Plus, Trash2, Bitcoin, Smartphone, DollarSign, Wallet } from "lucide-react"

type PaymentType = "card" | "crypto" | "upi" | "paypal" | "bank"

interface PaymentMethod {
  id: number
  type: PaymentType
  isDefault: boolean
  // Card fields
  cardNumber?: string
  cardholderName?: string
  expiryDate?: string
  // Crypto fields
  cryptoAddress?: string
  cryptoType?: string
  // UPI fields
  upiId?: string
  // PayPal fields
  paypalEmail?: string
  // Bank fields
  accountNumber?: string
  bankName?: string
  accountHolder?: string
}

export default function ProfilePage() {
  const [profileData, setProfileData] = useState({
    displayName: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    bio: "Creator and developer",
  })

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: 1,
      type: "card",
      cardNumber: "4242",
      cardholderName: "John Doe",
      expiryDate: "12/25",
      isDefault: true,
    },
    {
      id: 2,
      type: "card",
      cardNumber: "5555",
      cardholderName: "John Doe",
      expiryDate: "08/26",
      isDefault: false,
    },
  ])

  const [showAddPayment, setShowAddPayment] = useState(false)
  const [selectedPaymentType, setSelectedPaymentType] = useState<PaymentType>("card")
  const [newPayment, setNewPayment] = useState<Partial<PaymentMethod>>({})

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfileData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddPayment = () => {
    let isValid = false

    if (selectedPaymentType === "card") {
      isValid = !!(newPayment.cardNumber && newPayment.cardholderName && newPayment.expiryDate)
    } else if (selectedPaymentType === "crypto") {
      isValid = !!(newPayment.cryptoAddress && newPayment.cryptoType)
    } else if (selectedPaymentType === "upi") {
      isValid = !!newPayment.upiId
    } else if (selectedPaymentType === "paypal") {
      isValid = !!newPayment.paypalEmail
    } else if (selectedPaymentType === "bank") {
      isValid = !!(newPayment.accountNumber && newPayment.bankName && newPayment.accountHolder)
    }

    if (isValid) {
      setPaymentMethods([
        ...paymentMethods,
        {
          id: Date.now(),
          type: selectedPaymentType,
          ...newPayment,
          isDefault: false,
        } as PaymentMethod,
      ])
      setNewPayment({})
      setShowAddPayment(false)
    }
  }

  const handleSetDefault = (id: number) => {
    setPaymentMethods(
      paymentMethods.map((method) => ({
        ...method,
        isDefault: method.id === id,
      })),
    )
  }

  const handleDeletePayment = (id: number) => {
    setPaymentMethods(paymentMethods.filter((method) => method.id !== id))
  }

  const getPaymentIcon = (type: PaymentType) => {
    switch (type) {
      case "card":
        return <CreditCard className="w-5 h-5 text-cyan-400" />
      case "crypto":
        return <Bitcoin className="w-5 h-5 text-cyan-400" />
      case "upi":
        return <Smartphone className="w-5 h-5 text-cyan-400" />
      case "paypal":
        return <DollarSign className="w-5 h-5 text-cyan-400" />
      case "bank":
        return <Wallet className="w-5 h-5 text-cyan-400" />
      default:
        return <CreditCard className="w-5 h-5 text-cyan-400" />
    }
  }

  const getPaymentDisplay = (method: PaymentMethod) => {
    switch (method.type) {
      case "card":
        return {
          title: `•••• ${method.cardNumber}`,
          subtitle: method.cardholderName,
          detail: `Expires ${method.expiryDate}`,
        }
      case "crypto":
        return {
          title: `${method.cryptoType?.toUpperCase()} Wallet`,
          subtitle: method.cryptoAddress?.slice(0, 10) + "...",
          detail: method.cryptoAddress,
        }
      case "upi":
        return {
          title: "UPI",
          subtitle: method.upiId,
          detail: method.upiId,
        }
      case "paypal":
        return {
          title: "PayPal",
          subtitle: method.paypalEmail,
          detail: method.paypalEmail,
        }
      case "bank":
        return {
          title: method.bankName,
          subtitle: method.accountHolder,
          detail: `Account: •••• ${method.accountNumber?.slice(-4)}`,
        }
      default:
        return { title: "Payment Method", subtitle: "", detail: "" }
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-slate-400">Manage your personal information and payment methods</p>
      </div>

      {/* Profile Information */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-6">Personal Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Display Name</label>
            <Input
              name="displayName"
              value={profileData.displayName}
              onChange={handleProfileChange}
              className="bg-slate-900 border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              name="email"
              type="email"
              value={profileData.email}
              onChange={handleProfileChange}
              className="bg-slate-900 border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <Input
              name="phone"
              value={profileData.phone}
              onChange={handleProfileChange}
              className="bg-slate-900 border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleProfileChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              rows={3}
            />
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Payment Methods</h2>
          <Button
            onClick={() => setShowAddPayment(!showAddPayment)}
            className="bg-cyan-500 hover:bg-cyan-600 text-white text-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </div>

        {/* Add Payment Form */}
        {showAddPayment && (
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 mb-6">
            {/* Payment Type Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-3">Payment Type</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {(["card", "crypto", "upi", "paypal", "bank"] as PaymentType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSelectedPaymentType(type)
                      setNewPayment({})
                    }}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                      selectedPaymentType === type
                        ? "bg-cyan-500/20 border-cyan-500 text-cyan-400"
                        : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {type === "card" && "Card"}
                    {type === "crypto" && "Crypto"}
                    {type === "upi" && "UPI"}
                    {type === "paypal" && "PayPal"}
                    {type === "bank" && "Bank"}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Form Fields */}
            <div className="space-y-4">
              {selectedPaymentType === "card" && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Card Number</label>
                    <Input
                      placeholder="4242 4242 4242 4242"
                      value={newPayment.cardNumber || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, cardNumber: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                    <Input
                      placeholder="John Doe"
                      value={newPayment.cardholderName || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, cardholderName: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <Input
                      placeholder="MM/YY"
                      value={newPayment.expiryDate || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, expiryDate: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                </>
              )}

              {selectedPaymentType === "crypto" && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Cryptocurrency Type</label>
                    <select
                      value={newPayment.cryptoType || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, cryptoType: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="">Select cryptocurrency</option>
                      <option value="bitcoin">Bitcoin (BTC)</option>
                      <option value="ethereum">Ethereum (ETH)</option>
                      <option value="usdc">USDC</option>
                      <option value="usdt">USDT</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Wallet Address</label>
                    <Input
                      placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f..."
                      value={newPayment.cryptoAddress || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, cryptoAddress: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                </>
              )}

              {selectedPaymentType === "upi" && (
                <div>
                  <label className="block text-sm font-medium mb-2">UPI ID</label>
                  <Input
                    placeholder="yourname@upi"
                    value={newPayment.upiId || ""}
                    onChange={(e) => setNewPayment({ ...newPayment, upiId: e.target.value })}
                    className="bg-slate-800 border-slate-600 text-white"
                  />
                </div>
              )}

              {selectedPaymentType === "paypal" && (
                <div>
                  <label className="block text-sm font-medium mb-2">PayPal Email</label>
                  <Input
                    placeholder="your.email@paypal.com"
                    type="email"
                    value={newPayment.paypalEmail || ""}
                    onChange={(e) => setNewPayment({ ...newPayment, paypalEmail: e.target.value })}
                    className="bg-slate-800 border-slate-600 text-white"
                  />
                </div>
              )}

              {selectedPaymentType === "bank" && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Bank Name</label>
                    <Input
                      placeholder="Your Bank Name"
                      value={newPayment.bankName || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, bankName: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Account Holder Name</label>
                    <Input
                      placeholder="John Doe"
                      value={newPayment.accountHolder || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, accountHolder: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Account Number</label>
                    <Input
                      placeholder="1234567890"
                      value={newPayment.accountNumber || ""}
                      onChange={(e) => setNewPayment({ ...newPayment, accountNumber: e.target.value })}
                      className="bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                </>
              )}

              <div className="flex gap-2">
                <Button onClick={handleAddPayment} className="bg-cyan-500 hover:bg-cyan-600 text-white">
                  Add Payment Method
                </Button>
                <Button
                  onClick={() => setShowAddPayment(false)}
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods List */}
        <div className="space-y-3">
          {paymentMethods.length === 0 ? (
            <p className="text-slate-400 text-sm">No payment methods added yet</p>
          ) : (
            paymentMethods.map((method) => {
              const display = getPaymentDisplay(method)
              return (
                <div
                  key={method.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    method.isDefault ? "bg-cyan-500/10 border-cyan-500/50" : "bg-slate-900/50 border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {getPaymentIcon(method.type)}
                    <div>
                      <p className="font-medium">
                        {display.title}
                        {method.isDefault && (
                          <span className="ml-2 text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">Default</span>
                        )}
                      </p>
                      <p className="text-sm text-slate-400">{display.subtitle}</p>
                      <p className="text-xs text-slate-500">{display.detail}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!method.isDefault && (
                      <Button
                        onClick={() => handleSetDefault(method.id)}
                        variant="ghost"
                        className="text-xs text-cyan-400 hover:text-cyan-300 hover:bg-slate-800"
                      >
                        Set Default
                      </Button>
                    )}
                    <Button
                      onClick={() => handleDeletePayment(method.id)}
                      variant="ghost"
                      className="text-slate-400 hover:text-red-400 hover:bg-slate-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )
            })
          )}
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
