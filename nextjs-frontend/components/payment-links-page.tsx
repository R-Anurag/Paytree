"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

type PaymentLink = {
  id: string
  createdAt: string
  amount: number
  referenceId?: string
  customer?: string
  url: string
  status: "created" | "sent" | "paid" | "cancelled"
  type: "one-time" | "subscription" | "invoice"
}

// Demo data to render the table
const DEMO_DATA: PaymentLink[] = [
  {
    id: "plink_RQxS1ZhVaPGorb",
    createdAt: "2025-10-08T16:42:26Z",
    amount: 20000,
    referenceId: "1233",
    customer: "john@example.com",
    url: "https://paytrae.link/r/Abc123",
    status: "sent",
    type: "one-time",
  },
]

export default function PaymentLinksPage() {
  const [status, setStatus] = useState<string>("all")
  const [type, setType] = useState<string>("all")
  const [count, setCount] = useState<number>(25)
  const [query, setQuery] = useState({
    linkId: "",
    batchId: "",
    referenceId: "",
    contact: "",
    email: "",
    notes: "",
    from: "",
    to: "",
  })
  const [pickerOpen, setPickerOpen] = useState(false)
  const router = useRouter()

  const filtered = useMemo(() => {
    return DEMO_DATA.filter((row) => {
      if (status !== "all" && row.status !== status) return false
      if (type !== "all" && row.type !== type) return false
      if (query.linkId && !row.id.toLowerCase().includes(query.linkId.toLowerCase())) return false
      if (query.referenceId && !row.referenceId?.toLowerCase().includes(query.referenceId.toLowerCase())) return false
      if (query.email && !row.customer?.toLowerCase().includes(query.email.toLowerCase())) return false
      return true
    }).slice(0, count)
  }, [status, type, count, query])

  function clearFilters() {
    setStatus("all")
    setType("all")
    setCount(25)
    setQuery({ linkId: "", batchId: "", referenceId: "", contact: "", email: "", notes: "", from: "", to: "" })
  }

  function handleSelectType(type: "standard" | "upi") {
    setPickerOpen(false)
    router.push(`/payment-links/new?type=${type}`)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Payment Links" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Top info panel */}
          <Card className="border-muted relative overflow-hidden">
            <CardContent className="p-0">
              <div className="relative p-6 md:p-10">
                {/* subtle background wash */}
                <div className="pointer-events-none absolute inset-0 bg-primary/5 [mask-image:radial-gradient(60%_60%_at_80%_20%,black,transparent)]"></div>

                {/* left illustration */}
                

                {/* heading */}
                <div className="relative">
                  <p className="text-xs text-muted-foreground font-semibold tracking-wide">GET STARTED</p>
                  <div className="mt-2 mb-6 h-1 w-8 bg-primary rounded"></div>
                </div>

                {/* stepper */}
                <div className="relative flex items-center justify-center gap-3 md:gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 ring-2 ring-primary flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-primary" aria-hidden />
                  </div>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i} className="h-2 w-2 rounded-full bg-muted-foreground/30"></span>
                  ))}
                  <div className="h-12 w-12 rounded-full ring-4 ring-primary/30 flex items-center justify-center">
                    <div className="h-6 w-6 rounded-full ring-2 ring-primary" />
                  </div>
                </div>

                {/* two steps */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">1. Payment link created</h3>
                    <p className="text-muted-foreground mt-2">
                      Create a payment link instantly and notify your customer via sms or email.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">2. Receive Payments</h3>
                    <p className="text-muted-foreground mt-2">
                      Your customers can make domestic and international payments directly on the payment link.
                    </p>
                  </div>
                </div>

                {/* primary action */}
                <div className="mt-6">
                  
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Links section */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <span>Payment Links</span>
                <div className="flex items-center gap-3 text-sm">
                  <Link href="#" className="text-primary">
                    Reminder Settings
                  </Link>
                  <Link href="#" className="text-primary">
                    Need help? Take a tour
                  </Link>
                  <Link href="#" className="text-primary">
                    Documentation
                  </Link>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Actions */}
              <div className="flex items-center">
                <Button onClick={() => setPickerOpen(true)}>+ Create Payment Link</Button>
                <CheckCircle2 className="ml-2 h-4 w-4 text-primary" />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Payment Link Status</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="created">Created</SelectItem>
                      <SelectItem value="sent">Sent</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Payment Link Id</Label>
                  <Input
                    value={query.linkId}
                    onChange={(e) => setQuery({ ...query, linkId: e.target.value })}
                    placeholder="plink_..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Batch Id</Label>
                  <Input value={query.batchId} onChange={(e) => setQuery({ ...query, batchId: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Reference Id</Label>
                  <Input
                    value={query.referenceId}
                    onChange={(e) => setQuery({ ...query, referenceId: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Customer Contact</Label>
                  <Input value={query.contact} onChange={(e) => setQuery({ ...query, contact: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Customer Email</Label>
                  <Input value={query.email} onChange={(e) => setQuery({ ...query, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Notes</Label>
                  <Input value={query.notes} onChange={(e) => setQuery({ ...query, notes: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Count</Label>
                  <Input type="number" value={count} onChange={(e) => setCount(Number(e.target.value || 0))} />
                </div>

                <div className="space-y-2">
                  <Label>Payment Link Type</Label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="one-time">One-time</SelectItem>
                      <SelectItem value="subscription">Subscription</SelectItem>
                      <SelectItem value="invoice">Invoice</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>From</Label>
                  <Input
                    type="date"
                    value={query.from}
                    onChange={(e) => setQuery({ ...query, from: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Input type="date" value={query.to} onChange={(e) => setQuery({ ...query, to: e.target.value })} />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button>Search</Button>
                <Button variant="secondary" onClick={clearFilters}>
                  Clear
                </Button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Payment Link Id</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Reference Id</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Payment Link</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>
                          <Link href="#" className="text-primary">
                            {row.id}
                          </Link>
                        </TableCell>
                        <TableCell>{new Date(row.createdAt).toLocaleString()}</TableCell>
                        <TableCell className="text-right">₹ {(row.amount / 100).toFixed(2)}</TableCell>
                        <TableCell>{row.referenceId || "--"}</TableCell>
                        <TableCell>{row.customer || "--"}</TableCell>
                        <TableCell>
                          <Link href={row.url} className="text-primary" target="_blank" rel="noreferrer">
                            {row.url}
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filtered.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground">
                          No payment links found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                <p className="text-xs text-muted-foreground mt-3">
                  Showing {Math.max(1, filtered.length)} - {filtered.length}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Modal: Pick a Payment Link Type */}
          <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
            <DialogContent className="sm:max-w-[820px] p-0">
              <DialogHeader className="px-6 pt-6">
                <DialogTitle className="text-center text-xl md:text-2xl">Pick a Payment Link Type</DialogTitle>
              </DialogHeader>

              <div className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Standard Payment Link */}
                  <button
                    type="button"
                    onClick={() => handleSelectType("standard")}
                    className="group text-left rounded-xl border border-border bg-background overflow-hidden shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition"
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={"/images/pl-standard.jpg"}
                        alt="Standard payment link illustration"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 380px"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-foreground">Standard Payment Link</h4>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Create a classic payment link to collect payment from your customers in all payment methods.
                      </p>
                    </div>
                  </button>

                  {/* UPI Payment Link */}
                  <button
                    type="button"
                    onClick={() => handleSelectType("upi")}
                    className="group text-left rounded-xl border border-border bg-background overflow-hidden shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition"
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={"/images/pl-upi.jpg"}
                        alt="UPI payment link illustration"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 380px"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-foreground">UPI Payment Link</h4>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Collect UPI payments from your customers using UPI payment links, without knowing their UPI/VPA
                        addresses.
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          {/* End Modal */}
        </main>
      </div>
    </div>
  )
}
