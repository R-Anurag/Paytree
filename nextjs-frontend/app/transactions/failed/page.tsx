import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Info, Building2, Search } from "lucide-react"

export default function FailedPaymentsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Transactions" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold text-foreground">Failed</h1>
              <Button variant="ghost" size="sm" className="h-auto p-0 text-primary hover:bg-transparent">
                Today
                <span className="ml-1" aria-hidden="true">
                  ▼
                </span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Failed", highlighted: true },
                { label: "Bank-Related", highlighted: false },
                { label: "Customer drop-offs", highlighted: false },
                { label: "Business failures or others", highlighted: false },
              ].map(({ label, highlighted }) => (
                <Card key={label} className={highlighted ? "bg-muted/40" : ""}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-sm text-muted-foreground">{label}</h3>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="text-3xl font-semibold text-foreground">0</div>
                    <p className="text-sm text-muted-foreground">payments</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-foreground">Failed payments</h2>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <Select defaultValue="7days">
                  <SelectTrigger className="w-[140px] bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="all">
                  <SelectTrigger className="w-[200px] bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Payment method: All</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="netbanking">Netbanking</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2 md:min-w-[420px]">
                <Select defaultValue="payment_id">
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment_id">Payment ID</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative flex-1">
                  <Input placeholder="Search" className="pr-10" />
                  <Button size="icon" className="absolute right-0 top-0 h-full rounded-l-none">
                    <Search className="h-4 w-4" />
                    <span className="sr-only">Search</span>
                  </Button>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/30">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Reason</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">
                          Customer detail
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Payment ID</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Bank RRN</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Created on</th>
                        <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="px-6 py-4 text-sm text-foreground">₹ 200.00</td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-flex items-center gap-1 rounded bg-destructive/10 text-destructive px-2 py-1 text-xs font-medium">
                            × Failed
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="inline-flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground">Banking Failure</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="text-foreground">+91 9535 475154</div>
                          <div className="text-xs text-muted-foreground">NA</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground font-mono">pay_RPiPxzkQmJWTKZ</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="text-foreground">--</div>
                          <div className="text-xs text-muted-foreground">Netbanking</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">Sun Oct 5, 1:21pm</td>
                        <td className="px-6 py-4 text-sm text-right">
                          <Link
                            href="/transactions/pay_RPiPxzkQmJWTKZ"
                            className="text-primary hover:underline inline-flex items-center gap-1"
                          >
                            Details
                            <span aria-hidden="true">→</span>
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="py-6 text-center text-sm text-muted-foreground">Showing 1 - 1</div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
