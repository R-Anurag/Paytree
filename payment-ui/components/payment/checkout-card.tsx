"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { QrCode, CreditCard, Landmark, WalletIcon } from "lucide-react"

type Props = {
  name: string
  amount: string
  defaultCountryCode?: string
}

export function CheckoutCard({ name, amount, defaultCountryCode = "+91" }: Props) {
  const [code, setCode] = useState(defaultCountryCode)
  const [phone, setPhone] = useState("")
  const [phase, setPhase] = useState<"contact" | "methods">("contact")
  const [loading, setLoading] = useState(false)
  const requiredLength = code === "+91" ? 10 : 7

  return (
    <Card>
      {/* Header */}
      <div className="rounded-t-lg bg-primary text-primary-foreground p-4 md:p-6">
        {phase === "contact" ? (
          <div className="mx-auto flex flex-col items-center gap-3">
            <div
              aria-hidden="true"
              className="size-12 rounded-full bg-primary-foreground/15 grid place-items-center text-lg font-medium"
            >
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="text-sm opacity-90">{name}</div>
            <div className="mt-1 text-center">
              <div className="text-xs opacity-80">Total Amount</div>
              <div className="text-2xl font-semibold">{amount}</div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="size-9 rounded-full bg-primary-foreground/15 grid place-items-center text-sm font-medium"
              >
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm font-medium">{name}</div>
            </div>
            <div
              aria-hidden="true"
              className="size-8 rounded-full bg-primary-foreground/10 grid place-items-center text-xs"
              title="Account"
            >
              <span className="sr-only">Account</span>
              <div className="size-2 rounded-full bg-primary-foreground" />
            </div>
          </div>
        )}
      </div>

      {/* Body */}
      {phase === "contact" ? (
        <CardContent className="p-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (phone.trim().length >= requiredLength) {
                setLoading(true)
                setTimeout(() => {
                  setPhase("methods")
                  setLoading(false)
                }, 350)
              }
            }}
          >
            <div className="font-medium">Contact details</div>
            <p className="text-sm text-muted-foreground">Enter mobile number to continue</p>

            {/* Phone input group */}
            <div className="flex items-stretch gap-2">
              <label className="sr-only" htmlFor="country-code">
                Country code
              </label>
              <select
                id="country-code"
                aria-label="Country code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={cn(
                  "w-28 rounded-md border bg-background px-2 py-2 text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                )}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+61">+61</option>
              </select>

              <label className="sr-only" htmlFor="phone">
                Mobile number
              </label>
              <Input
                id="phone"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Mobile number"
                name="phone"
                autoComplete="tel-national"
                value={phone}
                maxLength={15}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
                aria-label="Mobile number"
                aria-invalid={phone.length > 0 && phone.length < requiredLength}
              />
            </div>

            {/* Inline validation helper */}
            {phone.length > 0 && phone.length < requiredLength && (
              <p className="text-xs text-destructive">Enter a valid {requiredLength}-digit number.</p>
            )}

            <Button
              className="w-full"
              type="submit"
              disabled={phone.length < requiredLength || loading}
              onClick={() => {
                if (phone.length >= requiredLength && !loading) {
                  setLoading(true)
                  setTimeout(() => {
                    setPhase("methods")
                    setLoading(false)
                  }, 350)
                }
              }}
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="size-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground"
                    aria-hidden="true"
                  />
                  Processing...
                </span>
              ) : (
                "Continue"
              )}
            </Button>

            <p className="text-[11px] text-muted-foreground leading-5">
              By proceeding, you agree to our{" "}
              <a href="#" className="underline underline-offset-4">
                Privacy Notice
              </a>
              . You can{" "}
              <a href="#" className="underline underline-offset-4">
                edit preferences
              </a>{" "}
              anytime.
            </p>
          </form>
        </CardContent>
      ) : (
        <CardContent className="p-4 md:p-6 space-y-5">
          {/* QR block */}
          <div className="rounded-md border bg-muted p-3 md:p-4">
            <div className="flex items-center gap-4">
              <img
                src="/static-qr-code-placeholder.jpg"
                alt="Payment QR code"
                className="rounded-md"
                width={128}
                height={128}
              />
              <div className="text-sm">
                <div className="font-medium mb-1">Scan the QR using any UPI App</div>
                <p className="text-muted-foreground">
                  Open your preferred UPI app and scan to pay. This preview is for design only.
                </p>
              </div>
            </div>
          </div>

          {/* All Payment Options */}
          <div>
            <div className="text-sm font-medium mb-2">All Payment Options</div>
            <Accordion type="single" collapsible className="rounded-lg border divide-y">
              <AccordionItem value="upi" className="px-3">
                <AccordionTrigger className="py-3 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <QrCode className="h-4 w-4" aria-hidden="true" /> UPI
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-3 text-sm text-muted-foreground">
                  Pay via UPI ID, QR, or supported apps.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="cards" className="px-3">
                <AccordionTrigger className="py-3 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CreditCard className="h-4 w-4" aria-hidden="true" /> Cards
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-3 text-sm text-muted-foreground">
                  Pay with debit or credit cards.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="netbanking" className="px-3">
                <AccordionTrigger className="py-3 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <Landmark className="h-4 w-4" aria-hidden="true" /> Netbanking
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-3 text-sm text-muted-foreground">
                  Pay directly from your bank account via netbanking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="wallet" className="px-3">
                <AccordionTrigger className="py-3 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <WalletIcon className="h-4 w-4" aria-hidden="true" /> Wallet
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-3 text-sm text-muted-foreground">
                  Pay using supported wallets.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Bottom bar */}
          <div className="flex items-center justify-between rounded-md bg-card border p-3 sticky bottom-0">
            <div className="text-sm">
              <div className="font-medium">{amount}</div>
              <button className="text-xs underline underline-offset-4 text-muted-foreground">View Details</button>
            </div>
            <Button
              className="min-w-32"
              onClick={() => {
                // Hook this to your payment handler
                console.log("[v0] Proceed clicked with phone:", { country: code, phone })
              }}
            >
              Continue
            </Button>
          </div>

          <button
            type="button"
            className="text-xs underline underline-offset-4 text-muted-foreground"
            onClick={() => setPhase("contact")}
          >
            Edit Contact Details
          </button>
        </CardContent>
      )}
    </Card>
  )
}
