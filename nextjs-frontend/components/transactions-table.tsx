"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const mockTransactions = [
  {
    id: "pay_RPiPxzkQmJWTKZ",
    bankRRN: "--",
    method: "Netbanking",
    customer: "+91 9535 475154",
    customerNote: "NA",
    date: "Sun Oct 5",
    time: "1:21pm",
    amount: "200.00",
    status: "failed",
  },
  {
    id: "pay_RPO4xxFj6I2g57",
    bankRRN: "527712926090",
    method: "UPI",
    customer: "+91 9535 475154",
    customerNote: "NA",
    date: "Sat Oct 4",
    time: "5:27pm",
    amount: "2.00",
    status: "captured",
  },
  {
    id: "pay_RPHs7tcPNq2TS",
    bankRRN: "527712926091",
    method: "Card",
    customer: "+91 9535 475155",
    customerNote: "NA",
    date: "Fri Oct 3",
    time: "3:15pm",
    amount: "150.50",
    status: "captured",
  },
  {
    id: "pay_RPGk6lG2ETwD",
    bankRRN: "--",
    method: "Wallet",
    customer: "+91 9535 475156",
    customerNote: "NA",
    date: "Thu Oct 2",
    time: "11:42am",
    amount: "500.00",
    status: "failed",
  },
]

export function TransactionsTable() {
  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-medium">Payment ID</TableHead>
            <TableHead className="font-medium">Bank RRN</TableHead>
            <TableHead className="font-medium">Customer detail</TableHead>
            <TableHead className="font-medium">Created on</TableHead>
            <TableHead className="font-medium text-right">Amount</TableHead>
            <TableHead className="font-medium">Status</TableHead>
            <TableHead className="w-24"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockTransactions.map((transaction) => (
            <TableRow key={transaction.id} className="hover:bg-muted/30">
              <TableCell className="font-mono text-sm">
                <Link href={`/transactions/${transaction.id}`} className="text-primary hover:underline">
                  {transaction.id}
                </Link>
              </TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <div className="text-sm text-foreground">{transaction.bankRRN}</div>
                  <div className="text-xs text-muted-foreground">{transaction.method}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <div className="text-sm text-foreground">{transaction.customer}</div>
                  <div className="text-xs text-muted-foreground">{transaction.customerNote}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <div className="text-sm text-foreground">{transaction.date}</div>
                  <div className="text-xs text-muted-foreground">{transaction.time}</div>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-medium text-foreground">₹{transaction.amount}</span>
              </TableCell>
              <TableCell>
                {transaction.status === "captured" ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                    Captured
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                    Failed
                  </Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Link href={`/transactions/${transaction.id}`}>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="border-t border-border px-6 py-3 bg-muted/20">
        <p className="text-sm text-muted-foreground text-center">Showing 1 - {mockTransactions.length}</p>
      </div>
    </div>
  )
}
