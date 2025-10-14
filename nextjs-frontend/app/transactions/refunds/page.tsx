"use client"

import { useState } from "react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function RefundsPage() {
  const [tab, setTab] = useState<"refunds" | "batch">("refunds")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Transactions" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-medium text-foreground">Refunds</h2>
                <Button variant="ghost" size="sm">
                  Today
                </Button>
              </div>
              <Link href="/" className="text-sm text-primary">
                Go Back
              </Link>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Refunded</h3>
                  <div className="text-3xl font-semibold">₹0.00</div>
                  <p className="text-sm text-muted-foreground">from 0 processed refunds</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Processing</h3>
                  <div className="text-3xl font-semibold">₹0.00</div>
                  <p className="text-sm text-muted-foreground">from 0 refunds</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Failed</h3>
                  <div className="text-3xl font-semibold">₹0.00</div>
                  <p className="text-sm text-muted-foreground">from 0 refunds</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <div className="border-b">
              <div className="flex gap-8">
                <button
                  onClick={() => setTab("refunds")}
                  className={`pb-3 text-sm font-medium border-b-2 ${tab === "refunds" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Refunds
                </button>
                <button
                  onClick={() => setTab("batch")}
                  className={`pb-3 text-sm font-medium border-b-2 ${tab === "batch" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Batch Refunds
                </button>
              </div>
            </div>

            {tab === "refunds" ? (
              <Card>
                <CardContent className="p-10 flex flex-col items-center text-center gap-4">
                  <img
                    alt=""
                    src={`/placeholder.svg?height=80&width=80&query=empty%20refunds`}
                    className="opacity-80"
                  />
                  <h3 className="text-lg font-semibold">Issue full, partial, or instant refunds</h3>
                  <p className="text-muted-foreground max-w-prose">
                    Refunds to customers get deducted from your current balance and appear here
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <Input placeholder="Batch Upload Id" className="w-[220px]" />
                    <Input placeholder="Count" className="w-[110px]" defaultValue="25" />
                    <Button>Search</Button>
                    <Button variant="secondary">Clear</Button>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <Button variant="link" className="text-primary">
                      Download Sample File
                    </Button>
                    <Button variant="link" className="text-primary">
                      Documentation
                    </Button>
                    <Button>Click here to upload</Button>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-5 text-sm text-muted-foreground border-b px-6 py-3">
                      <div>Batch Id</div>
                      <div>Count</div>
                      <div>Status</div>
                      <div>Created At</div>
                      <div>Actions</div>
                    </div>
                    <div className="p-10 text-center text-muted-foreground">No Batch Uploads Found!</div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
