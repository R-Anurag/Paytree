"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const mockOrders = [
  {
    id: "order_RRLdTIDl3eVfLR",
    amount: "100.00",
    attempts: 0,
    receipt: "",
    createdAt: "09 Oct 2025, 04:21:55 pm",
    status: "created",
  },
  {
    id: "order_RRLHsVTcPNq2TS",
    amount: "10.00",
    attempts: 0,
    receipt: "",
    createdAt: "09 Oct 2025, 04:01:29 pm",
    status: "created",
  },
  {
    id: "order_RRLHk0l6G2ETwD",
    amount: "10.00",
    attempts: 0,
    receipt: "",
    createdAt: "09 Oct 2025, 04:01:21 pm",
    status: "created",
  },
  {
    id: "order_RQxS9woHoVfpHw",
    amount: "200.00",
    attempts: 0,
    receipt: "1233",
    createdAt: "08 Oct 2025, 04:42:34 pm",
    status: "created",
  },
  {
    id: "order_RPiP7m9ZhnYLS7",
    amount: "200.00",
    attempts: 1,
    receipt: "",
    createdAt: "05 Oct 2025, 01:20:17 pm",
    status: "attempted",
  },
  {
    id: "order_RPO4lNhJc8oZgd",
    amount: "2.00",
    attempts: 1,
    receipt: "",
    createdAt: "04 Oct 2025, 05:27:08 pm",
    status: "paid",
  },
]

export function OrdersTable() {
  return (
    <div className="space-y-4">
      {/* Filter Inputs */}
      <div className="flex gap-3 items-end">
        <div className="flex-1 space-y-1.5">
          <label className="text-sm font-medium text-foreground">Order Id</label>
          <Input placeholder="Enter order ID" />
        </div>
        <div className="flex-1 space-y-1.5">
          <label className="text-sm font-medium text-foreground">Receipt</label>
          <Input placeholder="Enter receipt number" />
        </div>
        <div className="w-40 space-y-1.5">
          <label className="text-sm font-medium text-foreground">Status</label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="created">Created</SelectItem>
              <SelectItem value="attempted">Attempted</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-32 space-y-1.5">
          <label className="text-sm font-medium text-foreground">Count</label>
          <Input defaultValue="25" type="number" />
        </div>
        <Button>Search</Button>
        <Button variant="outline">Clear</Button>
      </div>

      {/* Orders Table */}
      <div className="border border-border rounded-lg bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-medium">Order Id</TableHead>
              <TableHead className="font-medium">Amount</TableHead>
              <TableHead className="font-medium">Attempts</TableHead>
              <TableHead className="font-medium">Receipt</TableHead>
              <TableHead className="font-medium">Created At</TableHead>
              <TableHead className="font-medium">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm text-primary">{order.id}</TableCell>
                <TableCell className="font-medium">₹{order.amount}</TableCell>
                <TableCell>{order.attempts}</TableCell>
                <TableCell className="text-muted-foreground">{order.receipt || "—"}</TableCell>
                <TableCell className="text-sm">{order.createdAt}</TableCell>
                <TableCell>
                  {order.status === "paid" && (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Paid</Badge>
                  )}
                  {order.status === "attempted" && (
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Attempted</Badge>
                  )}
                  {order.status === "created" && <Badge variant="secondary">Created</Badge>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="border-t border-border px-6 py-3 bg-muted/20">
          <p className="text-sm text-muted-foreground text-center">Showing 1 - {mockOrders.length}</p>
        </div>
      </div>
    </div>
  )
}
