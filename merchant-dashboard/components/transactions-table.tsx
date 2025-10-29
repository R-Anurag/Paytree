// transactions-table.tsx
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface Transaction {
  paymentId: string;
  orderId: string;
  merchantOrderId: string;
  network: string;
  depositAddress: string;
  settledAmountRequested: number;
  settledCurrency: string;
  status: string;
  createdAt: string;
  customerName?: string;
  customerEmail?: string;
  transactionHash?: string;
}

interface Props {
  transactions: Transaction[];
  page: number;
  totalCount: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

export function TransactionsTable({ transactions, page, totalCount, rowsPerPage, onPageChange, loading }: Props) {
  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage + 1;
  const endIndex = Math.min(page * rowsPerPage, totalCount);

  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      {loading && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-medium">Payment ID</TableHead>
            <TableHead className="font-medium">Network</TableHead>
            <TableHead className="font-medium">Customer</TableHead>
            <TableHead className="font-medium">Created on</TableHead>
            <TableHead className="font-medium text-right">Amount</TableHead>
            <TableHead className="font-medium">Status</TableHead>
            <TableHead className="w-24"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                No transactions found
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction) => (
              <TableRow key={transaction.paymentId} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">
                  <Link href={`/transactions/${transaction.paymentId}`} className="text-primary hover:underline">
                    {transaction.paymentId}
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground">{transaction.network || "--"}</div>
                    <div className="text-xs text-muted-foreground">{transaction.merchantOrderId}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground">{transaction.customerName || "--"}</div>
                    <div className="text-xs text-muted-foreground">{transaction.customerEmail || "--"}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(transaction.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-medium text-foreground">
                    {transaction.settledCurrency} {transaction.settledAmountRequested.toFixed(2)}
                  </span>
                </TableCell>
                <TableCell>
                  {transaction.status === "Completed" ? (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                      Completed
                    </Badge>
                  ) : transaction.status === "Pending" ? (
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></span>
                      Pending
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                      {transaction.status}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/transactions/${transaction.paymentId}`}>
                    <Button variant="ghost" size="sm">
                      Details
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="border-t border-border px-6 py-3 bg-muted/20 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex} - {endIndex} of {totalCount}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1 || loading}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages || loading}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
