"use client"

import type React from "react"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, ArrowLeft } from "lucide-react"

type Props = { id: string }

const MOCK = {
  amount: "₹ 2.00",
  status: "Captured",
  createdAt: "Sat Oct 4, 05:27pm",
  bankRRN: "527712926090",
  orderId: "order_RPO4INhJc8oZgd",
  invoiceId: "--",
  method: "UPI",
  payer: "prabhuneeshr-1@okaxis",
  payerAccountType: "Bank Account",
  customerPhone: "+91 9535 475154",
  customerEmail: "void@razorpay.com",
  fee: "₹ 0.05",
  gst: "₹ 0.00",
  totalFee: "₹ 0.05",
  appName: "--",
  appId: "--",
  description: "--",
  notes: "comment: --",
  settlement: {
    id: "setl_RQVsMNU9XLcvmG",
    utr: "CB0097672491",
    net: "₹ 1.95",
    date: "Tue, Oct 7, 2025 1:43 PM",
  },
}

export function TransactionDetails({ id }: Props) {
  return (
    <div className="flex">
      <div className="flex-1 space-y-6">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Go Back
          </Link>
        </div>

        {/* Header: amount + status */}
        <Card>
          <CardContent className="flex items-center justify-between py-6">
            <div className="flex items-center gap-4">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-semibold">{MOCK.amount}</div>
                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                    {MOCK.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">Created on: {MOCK.createdAt}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0">
            <DetailRow label="Payment ID" value={<span className="font-mono text-sm">{id}</span>} />
            <DetailRow label="Bank RRN" value={<span className="font-mono text-sm">{MOCK.bankRRN}</span>} />
            <DetailRow
              label="Order ID"
              value={
                <Link href="#" className="text-primary hover:underline">
                  {MOCK.orderId}
                </Link>
              }
            />
            <DetailRow label="Invoice ID" value={MOCK.invoiceId} />
            <Separator className="my-2" />
            <DetailRow
              label="Payment method"
              value={
                <div className="space-y-0.5">
                  <div>
                    {MOCK.method}: {MOCK.payer}
                  </div>
                  <div className="text-muted-foreground text-sm">Payer Account Type: {MOCK.payerAccountType}</div>
                </div>
              }
            />
            <DetailRow
              label="Customer details"
              value={
                <div className="space-y-0.5">
                  <div>{MOCK.customerPhone}</div>
                  <div className="text-muted-foreground text-sm">{MOCK.customerEmail}</div>
                </div>
              }
            />
            <Separator className="my-2" />
            <DetailRow
              label="Total Fee"
              value={
                <div className="space-y-0.5">
                  <div>{MOCK.totalFee}</div>
                  <div className="text-muted-foreground text-sm">Razorpay Fee – {MOCK.fee}</div>
                  <div className="text-muted-foreground text-sm">GST – {MOCK.gst}</div>
                </div>
              }
            />
            <DetailRow label="Fee bearer" value="You pay the Razorpay platform fee" />
            <DetailRow label="App Name" value={MOCK.appName} />
            <DetailRow label="App ID" value={MOCK.appId} />
            <DetailRow label="Description" value={MOCK.description} />
            <DetailRow label="Notes" value={MOCK.notes} />
          </CardContent>
        </Card>

        {/* Refund Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Refund</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">No refund issued for this payment</div>
            <Button variant="secondary">Issue refund</Button>
          </CardContent>
        </Card>
      </div>

      {/* Right sidebar: Timeline + Refund CTA */}
      <div className="w-full max-w-sm pl-6">
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <TimelineItem title="Payment created" subtitle="Sat, Oct 4, 2025 5:27 PM" />
            <TimelineItem title="Payment authorized" subtitle="Sat, Oct 4, 2025 5:27 PM" />
            <TimelineItem title="Payment captured" subtitle="Sat, Oct 4, 2025 5:27 PM" />
            <TimelineItem
              title="Settlement (Processed)"
              description={`ID: ${MOCK.settlement.id}\nUTR number: ${MOCK.settlement.utr}\nNet amount: ${MOCK.settlement.net}\n${MOCK.settlement.date}`}
            />
            <Link href={`/settlements/${MOCK.settlement.id}`} className="text-primary text-sm hover:underline">
              View details →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground mb-3">
              Initiate full, partial, or instant refunds to your customers
            </div>
            <Button className="w-full">Issue refund</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-4 py-3">
      <div className="text-muted-foreground">{label}</div>
      <div className="min-w-0">{value}</div>
    </div>
  )
}

function TimelineItem({
  title,
  subtitle,
  description,
}: {
  title: string
  subtitle?: string
  description?: string
}) {
  return (
    <div className="flex gap-3">
      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-300" />
      <div className="space-y-1">
        <div className="font-medium">{title}</div>
        {subtitle && <div className="text-sm text-muted-foreground">{subtitle}</div>}
        {description && <p className="text-sm text-muted-foreground whitespace-pre-line">{description}</p>}
      </div>
    </div>
  )
}
