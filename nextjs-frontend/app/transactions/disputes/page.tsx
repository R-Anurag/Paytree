"use client"

import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DisputesPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Transactions" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <Link href="/" className="text-sm text-primary">
              Go Back
            </Link>

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Disputes</h2>
              <Button variant="link" className="text-primary">
                Guide to Dispute
              </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 items-center">
              <Input placeholder="Dispute Id" className="w-[220px]" />
              <Input placeholder="Payment Id" className="w-[220px]" />
              <Select defaultValue="90">
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">Past 30 Days</SelectItem>
                  <SelectItem value="90">Past 90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="11 Jul 2025" className="w-[160px]" />
              <Input placeholder="09 Oct 2025" className="w-[160px]" />
              <Select defaultValue="allType">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Dispute Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="allType">All</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="allState">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Dispute State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="allState">All</SelectItem>
                </SelectContent>
              </Select>
              <Button>Search</Button>
              <Button variant="secondary">Clear</Button>
            </div>

            {/* Table */}
            <Card>
              <CardContent className="p-0">
                <div className="grid grid-cols-7 text-sm text-muted-foreground border-b px-6 py-3">
                  <div>Dispute Id</div>
                  <div>Payment Id</div>
                  <div>Amount</div>
                  <div>Type</div>
                  <div>Respond By</div>
                  <div>Created At</div>
                  <div>Status</div>
                </div>
                <div className="p-10 text-center text-muted-foreground">
                  No disputes found for the selected duration and criteria!
                </div>
              </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground max-w-3xl">
              A dispute is a situation that arises when your customer or the issuing bank questions the validity of
              payment. It could arise due to reasons such as unauthorised charges, failure to deliver promised
              merchandise, excessive charges and so on.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
