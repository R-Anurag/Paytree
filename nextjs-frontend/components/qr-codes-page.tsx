"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle2, HelpCircle, Plus, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { useState } from "react"

type Row = {
  id: string
  description: string
  usage: "Single Use" | "Multiple Use"
  amount: string
  createdAt: string
  status: "Active" | "Inactive"
}

type PaymentRow = {
  id: string
  amount: string
  email: string
  contact: string
  createdAt: string
  status: "Authorized" | "Captured" | "Failed" | "Refunded" | "Created"
}

const sampleRows: Row[] = [
  {
    id: "qr_RRLK7gzrni2qjA",
    description: "Ki",
    usage: "Multiple Use",
    amount: "$ 0.00",
    createdAt: "09 Oct 2025, 04:03:37 pm",
    status: "Active",
  },
  {
    id: "qr_RP0plzyx7oqjz0",
    description: "-",
    usage: "Multiple Use",
    amount: "$ 0.00",
    createdAt: "04 Oct 2025, 06:11:39 pm",
    status: "Active",
  },
]

function QrCreateDialog() {
  const [desc, setDesc] = useState("")
  const max = 120

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Here we would call an API to create the QR. For now, just close the dialog via the default action.
    // You can wire this to your backend later.
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create QR Codes
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Create QR Code</DialogTitle>
          <DialogDescription className="sr-only">Configure QR usage and options</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-6">
          {/* QR Usage */}
          <div className="grid gap-3">
            <p className="font-medium text-foreground">QR Usage</p>
            <RadioGroup defaultValue="multiple" className="grid gap-3 md:grid-cols-2">
              <label htmlFor="usage-multiple" className="flex items-center gap-3 cursor-pointer">
                <RadioGroupItem id="usage-multiple" value="multiple" />
                <span>Multiple Payments</span>
              </label>
              <label htmlFor="usage-single" className="flex items-center gap-3 cursor-pointer">
                <RadioGroupItem id="usage-single" value="single" />
                <span>Single Payment</span>
              </label>
            </RadioGroup>
          </div>

          {/* Fixed amount? */}
          <div className="grid gap-3">
            <p className="font-medium text-foreground">Accept only fixed amount on this QR?</p>
            <RadioGroup defaultValue="no" className="grid gap-3 md:grid-cols-2">
              <label htmlFor="fixed-no" className="flex items-center gap-3 cursor-pointer">
                <RadioGroupItem id="fixed-no" value="no" />
                <span>No</span>
              </label>
              <label htmlFor="fixed-yes" className="flex items-center gap-3 cursor-pointer">
                <RadioGroupItem id="fixed-yes" value="yes" />
                <span>Yes</span>
              </label>
            </RadioGroup>
          </div>

          {/* Description */}
          <div className="grid gap-2">
            <Label htmlFor="qr-desc">
              Description <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <Textarea
              id="qr-desc"
              placeholder="Description will be visible on the QR Code."
              value={desc}
              onChange={(e) => setDesc(e.target.value.slice(0, max))}
              maxLength={max}
              className="min-h-24"
            />
            <div className="text-xs text-muted-foreground text-right">
              {desc.length} / {max}
            </div>
          </div>

          {/* Advanced options teaser like the screenshot */}
          <Accordion type="single" collapsible className="border-t pt-3">
            <AccordionItem value="adv">
              <AccordionTrigger className="text-base font-semibold">View Advance Options</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                QR Name, auto-closing date and internal notes
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <DialogFooter className="gap-3 sm:justify-between">
            <DialogClose asChild>
              <Button variant="secondary" type="button" className="sm:order-1">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" className="sm:order-2">
              Create QR Code
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function QRCodesPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar active="QR Codes" />

      <main className="flex-1 flex flex-col gap-6 p-4 md:p-6">
        {/* Get Started Banner */}
        <Card className="p-4 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Illustration placeholder */}
            <div className="hidden md:block"></div>

            <div className="flex-1 grid gap-3 text-center md:text-left">
              <p className="text-sm font-medium tracking-wide text-muted-foreground">GET STARTED</p>

              <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                <div className="flex flex-col items-center md:items-start gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" aria-hidden="true" />
                    <h2 className="text-lg font-semibold text-foreground text-pretty">1. QR Code Created</h2>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Create as many QR codes as required, and print them or share with others.
                  </p>
                </div>

                <div className="flex flex-col items-center md:items-start gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-primary text-primary"
                      aria-hidden="true"
                    >
                      <span className="sr-only">Progress</span>•
                    </span>
                    <h2 className="text-lg font-semibold text-foreground text-pretty">2. Receive Payments</h2>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Customers can pay by scanning your QR codes using supported apps.
                  </p>
                </div>
              </div>
            </div>

            {/* Dismiss affordance area kept minimal intentionally */}
            <div className="hidden md:block w-6 shrink-0" aria-hidden="true" />
          </div>
        </Card>

        {/* Tabs + Actions Row */}
        <div className="flex flex-col gap-4">
          <Tabs defaultValue="qrcodes" className="w-full">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
              <TabsList className="bg-transparent p-0 w-fit">
                <TabsTrigger
                  value="qrcodes"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-3 py-2"
                >
                  QR Codes
                </TabsTrigger>
                <TabsTrigger value="payments" className="rounded-none px-3 py-2">
                  Payments
                </TabsTrigger>
              </TabsList>

              {/* Actions on the right */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Need help? Take a tour</span>
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Documentation</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <QrCreateDialog />
              </div>
            </div>

            {/* Content panels */}
            <TabsContent value="qrcodes" className="mt-0 space-y-4">
              <Filters />
              <QRTable rows={sampleRows} />
            </TabsContent>
            <TabsContent value="payments" className="mt-0 space-y-4">
              <PaymentsFilters />
              <PaymentsTable rows={[]} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

function Filters() {
  return (
    <Card className="p-4 md:p-6">
      <form
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Filter QR codes"
      >
        <div className="grid gap-2">
          <Label htmlFor="status">QR Code Status</Label>
          <Select>
            <SelectTrigger id="status" aria-label="QR Code Status">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="qrid">QR Code ID</Label>
          <Input id="qrid" placeholder="e.g. qr_123..." />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="qrname">QR Name</Label>
          <Input id="qrname" placeholder="Optional" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="custname">Customer Name</Label>
          <Input id="custname" placeholder="Optional" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="custemail">Customer Email</Label>
          <Input id="custemail" type="email" placeholder="name@example.com" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="contact">Customer Contact</Label>
          <Input id="contact" placeholder="+91 90000 00000" />
        </div>

        <div className="grid gap-2 md:col-span-2 lg:col-span-3">
          <Label htmlFor="notes">Notes</Label>
          <Input id="notes" placeholder="Search notes" />
        </div>

        <div className="flex gap-3 md:col-span-1 lg:col-span-3">
          <Button type="submit" className="px-6">
            Search
          </Button>
          <Button type="reset" variant="secondary">
            Clear
          </Button>
        </div>
      </form>
    </Card>
  )
}

function QRTable({ rows }: { rows: Row[] }) {
  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[180px]">QR Code ID</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>QR Usage</TableHead>
            <TableHead>Amount Received</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell>
                <Link href="#" className="text-primary hover:underline">
                  {r.id}
                </Link>
              </TableCell>
              <TableCell className="text-muted-foreground">{r.description}</TableCell>
              <TableCell className="text-muted-foreground">{r.usage}</TableCell>
              <TableCell className="text-muted-foreground">{r.amount}</TableCell>
              <TableCell className="text-muted-foreground">{r.createdAt}</TableCell>
              <TableCell>
                <Badge className="bg-cyan-500/10 text-cyan-600 hover:bg-cyan-500/20 border-transparent">
                  {r.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

function PaymentsFilters() {
  return (
    <Card className="p-4 md:p-6">
      <form
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Filter payments linked to QR codes"
      >
        <div className="grid gap-2">
          <Label htmlFor="p-qrid">QR Code Id</Label>
          <Input id="p-qrid" placeholder="e.g. qr_123..." />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-payid">Payment Id</Label>
          <Input id="p-payid" placeholder="e.g. pay_123..." />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-status">Payment Status</Label>
          <Select>
            <SelectTrigger id="p-status" aria-label="Payment Status">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="authorized">Authorized</SelectItem>
              <SelectItem value="captured">Captured</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="refunded">Refunded</SelectItem>
              <SelectItem value="created">Created</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-email">Email</Label>
          <Input id="p-email" type="email" placeholder="name@example.com" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-bankref">Bank Reference Number</Label>
          <Input id="p-bankref" placeholder="Optional" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-notes">Notes</Label>
          <Input id="p-notes" placeholder="Search notes" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="p-count">Count</Label>
          <Input id="p-count" defaultValue={25} />
        </div>

        <div className="flex gap-3 md:col-span-2 lg:col-span-2">
          <Button type="submit" className="px-6">
            Search
          </Button>
          <Button type="reset" variant="secondary">
            Clear
          </Button>
        </div>
      </form>
    </Card>
  )
}

function PaymentsTable({ rows }: { rows: PaymentRow[] }) {
  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[160px]">Payment Id</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>
                <div className="py-10 text-center text-muted-foreground">No Payments Found!</div>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.id}</TableCell>
                <TableCell className="text-muted-foreground">{r.amount}</TableCell>
                <TableCell className="text-muted-foreground">{r.email}</TableCell>
                <TableCell className="text-muted-foreground">{r.contact}</TableCell>
                <TableCell className="text-muted-foreground">{r.createdAt}</TableCell>
                <TableCell className="text-muted-foreground">{r.status}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Card>
  )
}
