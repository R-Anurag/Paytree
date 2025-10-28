"use client"
import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link  from "next/link"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Calendar, IndianRupee, Mail, Phone, User } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function NewPaymentLinkPage() {
  const router = useRouter()
  const [searchParams] = useSearchParams()
  const type = searchParams?.type;
  const { toast } = useToast()

  // Form state
  const [amount, setAmount] = useState<string>("1")
  const [description, setDescription] = useState<string>("Description testing")
  const [customerName, setCustomerName] = useState<string>("TradingLeagues")
  const [email, setEmail] = useState<string>("test@example.com")
  const [phone, setPhone] = useState<string>("9999999999")
  const [notifyEmail, setNotifyEmail] = useState<boolean>(false)
  const [notifySms, setNotifySms] = useState<boolean>(false)
  const [referenceId, setReferenceId] = useState<string>("")
  const [noExpiry, setNoExpiry] = useState<boolean>(false)
  const [expiryDate, setExpiryDate] = useState<string>("")
  const [partialPayment, setPartialPayment] = useState<boolean>(false)
  const [notesOpen, setNotesOpen] = useState<boolean>(false)
  const [notes, setNotes] = useState<string>("")
  const [baseCurrency, setBaseCurrency] = useState<string>("USDT")
  const [settledCurrency, setSettledCurrency] = useState<string>("USDT")
  const [networkSymbol, setNetworkSymbol] = useState<string>("BSC")
  
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const title = useMemo(() => {
    return type === "upi" ? "UPI Payment Link" : "Standard Payment Link"
  }, [type])

  async function handleCreate() {
    try {
      setIsLoading(true)

      // Validate required fields
      if (!amount || parseFloat(amount) <= 0) {
        toast({
          title: "Validation Error",
          description: "Please enter a valid amount",
          variant: "destructive",
        })
        return
      }

      if (!customerName?.trim()) {
        toast({
          title: "Validation Error",
          description: "Please enter customer name",
          variant: "destructive",
        })
        return
      }

      // Prepare payload matching backend API
      const payload = {
        merchantOrderId: referenceId || `order-${Date.now()}`,
        baseAmount: amount,
        baseCurrency: baseCurrency,
        settledCurrency: settledCurrency,
        networkSymbol: networkSymbol,
        callBackUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/tylt/callback`,
        customerName: customerName,
        customerEmail: email,
        customerPhone: phone,
        comments: description || notes || "Payment request",
      }

      // Call backend API
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/payIn/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "include"
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to create payment link")
      }

      // Success - show payment details
      toast({
        title: "Payment Link Created",
        description: `Payment ID: ${data.paymentId}`,
      })

      // Redirect to payment page or show payment URL
      if (data.paymentPage) {
        // Option 1: Open in new tab
        window.open(data.paymentPage, "_blank")
        
        // Option 2: Redirect current page
        // window.location.href = data.paymentPage
        
        // router.push back to payment links list after a delay
        setTimeout(() => {
          router.push("/payment-links")
        }, 2000)
      } else {
        router.push("/payment-links")
      }

    } catch (error: any) {
      console.error("Error creating payment link:", error)
      toast({
        title: "Error",
        description: error.message || "Failed to create payment link",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background/60">
      {/* Centered panel to resemble modal */}
      <div className="mx-auto w-full max-w-xl px-4 py-6 md:py-10">
        <Card className="border shadow-md">
          <div className="p-6 md:p-7">
            <h2 className="text-xl font-semibold text-foreground">{title}</h2>

            {/* Amount */}
            <div className="mt-6 space-y-2">
              <Label htmlFor="amount" className="text-foreground">
                Amount<span className="text-destructive"> *</span>
              </Label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <IndianRupee className="size-4" />
                </div>
                <Input
                  id="amount"
                  inputMode="decimal"
                  type="text"
                  placeholder="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={isLoading}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Currency & Network Settings */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="base-currency">Base Currency</Label>
                <Input
                  id="base-currency"
                  value={baseCurrency}
                  onChange={(e) => setBaseCurrency(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="settled-currency">Settled Currency</Label>
                <Input
                  id="settled-currency"
                  value={settledCurrency}
                  onChange={(e) => setSettledCurrency(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="network">Network</Label>
                <Input
                  id="network"
                  value={networkSymbol}
                  onChange={(e) => setNetworkSymbol(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Payment For */}
            <div className="mt-5 space-y-2">
              <Label htmlFor="payment-for">Payment For</Label>
              <Input
                id="payment-for"
                placeholder="Payment description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* Customer Details */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Customer Details</p>

              {/* Customer Name */}
              <div className="mt-3">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <User className="size-4" />
                  </div>
                  <Input
                    type="text"
                    placeholder="Customer Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    disabled={isLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mt-3">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Mail className="size-4" />
                  </div>
                  <Input
                    type="email"
                    placeholder="test@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="mt-3">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Phone className="size-4" />
                  </div>
                  <Input
                    type="tel"
                    placeholder="9999999999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Notify toggles */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <Checkbox checked={notifyEmail} onCheckedChange={(v) => setNotifyEmail(Boolean(v))} disabled={isLoading} />
                  <span>Notify via Email</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <Checkbox checked={notifySms} onCheckedChange={(v) => setNotifySms(Boolean(v))} disabled={isLoading} />
                  <span>Notify via SMS</span>
                </label>
              </div>

              <div className="mt-2">
                <Link href="#" className="text-primary text-sm">
                  More ways to notify
                </Link>
              </div>
            </div>

            {/* Reference Id */}
            <div className="mt-6 space-y-2">
              <Label htmlFor="reference-id">Reference Id (Merchant Order ID)</Label>
              <Input
                id="reference-id"
                placeholder="Auto-generated if empty"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* Link Expiry */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Link Expiry</p>

              <label className="mt-2 flex items-center gap-2 text-sm text-foreground">
                <Checkbox checked={noExpiry} onCheckedChange={(v) => setNoExpiry(Boolean(v))} disabled={isLoading} />
                <span>No Expiry</span>
              </label>

              <div className="mt-2 max-w-xs">
                <div className="relative">
                  <Input
                    type="date"
                    placeholder="DD-MM-YYYY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    disabled={noExpiry || isLoading}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Calendar className="size-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Reminders */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Reminders</p>
              <p className="text-sm text-muted-foreground mt-1">
                Reminders is not set to payment links with no expiry date.
              </p>
              <Link href="#" className="text-primary text-sm">
                Set it up here
              </Link>
            </div>

            {/* Partial Payment */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Partial Payment</p>
              <label className="mt-2 flex items-center gap-2 text-sm text-foreground">
                <Checkbox checked={partialPayment} onCheckedChange={(v) => setPartialPayment(Boolean(v))} disabled={isLoading} />
                <span>Enable Partial Payment</span>
              </label>
            </div>

            {/* Notes */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Notes</p>
              {!notesOpen ? (
                <button 
                  type="button" 
                  onClick={() => setNotesOpen(true)} 
                  className="text-primary text-sm mt-1"
                  disabled={isLoading}
                >
                  + Add New
                </button>
              ) : (
                <div className="mt-2">
                  <Textarea 
                    placeholder="Add a note" 
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Sticky footer actions */}
          <div className="border-t bg-background p-4 flex items-center justify-end gap-3">
            <Button 
              variant="secondary" 
              onClick={() => router.push("/payment-links")}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Payment Link"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
