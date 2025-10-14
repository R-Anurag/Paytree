"use client"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Calendar, IndianRupee, Mail, Phone } from "lucide-react"

export default function NewPaymentLinkPage() {
  const router = useRouter()
  const params = useSearchParams()
  const type = params.get("type") || "standard"

  // Form state (demo only; integrate with backend as needed)
  const [amount, setAmount] = useState<string>("100.00")
  const [description, setDescription] = useState<string>("")
  const [email, setEmail] = useState<string>("john@example.com")
  const [phone, setPhone] = useState<string>("+91 987654321")
  const [notifyEmail, setNotifyEmail] = useState<boolean>(false)
  const [notifySms, setNotifySms] = useState<boolean>(false)
  const [referenceId, setReferenceId] = useState<string>("123456")
  const [noExpiry, setNoExpiry] = useState<boolean>(false)
  const [expiryDate, setExpiryDate] = useState<string>("")
  const [partialPayment, setPartialPayment] = useState<boolean>(false)
  const [notesOpen, setNotesOpen] = useState<boolean>(false)
  const [notes, setNotes] = useState<string>("")

  const title = useMemo(() => {
    return type === "upi" ? "UPI Payment Link" : "Standard Payment Link"
  }, [type])

  function handleCreate() {
    // For demo: navigate back. Hook this up to your API later.
    // console.log("[v0] Creating payment link with payload:", { amount, description, email, phone, notifyEmail, notifySms, referenceId, noExpiry, expiryDate, partialPayment, notes, type })
    router.push("/payment-links")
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
              <InputGroup>
                <InputGroupAddon aria-hidden="true">
                  <IndianRupee className="size-4" />
                </InputGroupAddon>
                <InputGroupInput
                  id="amount"
                  inputMode="decimal"
                  type="text"
                  placeholder="100.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Payment For */}
            <div className="mt-5 space-y-2">
              <Label htmlFor="payment-for">Payment For</Label>
              <Input
                id="payment-for"
                placeholder="Payment description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Customer Details */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Customer Details</p>

              {/* Email */}
              <div className="mt-3">
                <InputGroup>
                  <InputGroupAddon aria-hidden="true">
                    <Mail className="size-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </InputGroup>
              </div>

              {/* Phone */}
              <div className="mt-3">
                <InputGroup>
                  <InputGroupAddon aria-hidden="true">
                    <Phone className="size-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    type="tel"
                    placeholder="+91 987654321"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </InputGroup>
              </div>

              {/* Notify toggles */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <Checkbox checked={notifyEmail} onCheckedChange={(v) => setNotifyEmail(Boolean(v))} />
                  <span>Notify via Email</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <Checkbox checked={notifySms} onCheckedChange={(v) => setNotifySms(Boolean(v))} />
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
              <Label htmlFor="reference-id">Reference Id</Label>
              <Input
                id="reference-id"
                placeholder="123456"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
              />
            </div>

            {/* Link Expiry */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Link Expiry</p>

              <label className="mt-2 flex items-center gap-2 text-sm text-foreground">
                <Checkbox checked={noExpiry} onCheckedChange={(v) => setNoExpiry(Boolean(v))} />
                <span>No Expiry</span>
              </label>

              <div className="mt-2 max-w-xs">
                <InputGroup>
                  <InputGroupInput
                    type="date"
                    placeholder="DD-MM-YYYY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    disabled={noExpiry}
                  />
                  <InputGroupButton
                    type="button"
                    variant="ghost"
                    aria-label="Open calendar"
                    onClick={() => {
                      // native date input will open calendar on focus
                      document.getElementById("expiry-date-input")?.focus()
                    }}
                  >
                    <Calendar className="size-4" />
                  </InputGroupButton>
                </InputGroup>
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
                <Checkbox checked={partialPayment} onCheckedChange={(v) => setPartialPayment(Boolean(v))} />
                <span>Enable Partial Payment</span>
              </label>
            </div>

            {/* Notes */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground">Notes</p>
              {!notesOpen ? (
                <button type="button" onClick={() => setNotesOpen(true)} className="text-primary text-sm mt-1">
                  + Add New
                </button>
              ) : (
                <div className="mt-2">
                  <Textarea placeholder="Add a note" value={notes} onChange={(e) => setNotes(e.target.value)} />
                </div>
              )}
            </div>
          </div>

          {/* Sticky footer actions */}
          <div className="border-t bg-background p-4 flex items-center justify-end gap-3">
            <Button variant="secondary" onClick={() => router.push("/payment-links")}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Create Payment Link</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
