"use client"

import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const rows = [
  {
    createdOn: "Oct 07 2025, 01:43pm",
    settlementId: "setl_RQVsMNU9XLcvmG",
    utr: "CB0097672491",
    net: "₹ 1.95",
    status: "Processed",
  },
]

export function SettlementsTable() {
  return (
    <div className="rounded-md border border-border overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Created on</TableHead>
            <TableHead>Settlement ID</TableHead>
            <TableHead>UTR number</TableHead>
            <TableHead className="text-right">Net settlement</TableHead>
            <TableHead>Status</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.settlementId}>
              <TableCell className="whitespace-nowrap">{r.createdOn}</TableCell>
              <TableCell className="font-mono text-sm">
                <Link href={`/settlements/${r.settlementId}`} className="text-primary hover:underline">
                  {r.settlementId}
                </Link>
              </TableCell>
              <TableCell className="font-mono text-sm">{r.utr}</TableCell>
              <TableCell align="right">{r.net}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                >
                  {r.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Link href={`/settlements/${r.settlementId}`}>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="py-3 text-center text-sm text-muted-foreground">Showing 1 - 1</div>
    </div>
  )
}
