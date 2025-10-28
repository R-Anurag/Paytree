"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { QRCodeCanvas } from "qrcode.react";



import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";

type Transaction = {
  _id: string;
  paymentId: string;
  orderId: string;
  merchantOrderId: string;
  baseAmount: number;
  baseCurrency: string;
  settledCurrency: string;
  settledAmountRequested: number;
  settledAmountReceived: number;
  settledAmountCredited: number;
  commission: number;
  network?: string;
  depositAddress?: string;
  fromAddress?: string;
  transactionHash?: string;
  confirmationStatus: number;
  status: "Expired" | "Completed" | "Pending";
  paymentURL?: string;
  redirectURL?: string;
  expiresAt?: string;
  isFinal: boolean;
  isCredited: boolean;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  comments?: string;
  createdAt: string;
  updatedAt: string;
};

type TransactionResponse = {
  success: boolean;
  data: Transaction[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalRecords: number;
    rowsPerPage: number;
  };
  stats?: {
    totalAmount: number;
    completedCount: number;
    pendingCount: number;
    expiredCount: number;
  };
};

export default function TransactionsPage() {
  const router = useRouter();

  // Filter states
  const [status, setStatus] = useState<string>("all");
  const [network, setNetwork] = useState<string>("all");
  const [confirmationStatus, setConfirmationStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(20);

  // Data states
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalRecords: 0,
    rowsPerPage: 20,
  });
  const [stats, setStats] = useState({
    totalAmount: 0,
    completedCount: 0,
    pendingCount: 0,
    expiredCount: 0,
  });
  const [loading, setLoading] = useState<boolean>(false);

  // UI states
  const [pickerOpen, setPickerOpen] = useState(false);
  //qr 
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedQrUrl, setSelectedQrUrl] = useState<string | null>(null);

  const handleShareQr = (paymentId: string) => {
  const url = `${window.location.origin}/r/${paymentId}`;
  setSelectedQrUrl(url);
  setQrModalOpen(true);
};



  // Fetch transactions from API
  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        rows: rowsPerPage.toString(),
      });

      if (status !== "all") params.append("status", status);
      if (network !== "all") params.append("network", network);
      if (confirmationStatus !== "all")
        params.append("confirmationStatus", confirmationStatus);
      if (searchTerm) params.append("search", searchTerm);
      if (referenceId) params.append("merchantOrderId", referenceId);
      if (customerEmail) params.append("customerEmail", customerEmail);
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/transactions/payment-links?${params.toString()}`
      );
      const data: TransactionResponse = await response.json();

      if (data.success) {
        setTransactions(data.data);
        setPagination(data.pagination);
        if (data.stats) setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    } finally {
      setLoading(false);
    }

  }, [
    currentPage,
    rowsPerPage,
    status,
    network,
    confirmationStatus,
    searchTerm,
    referenceId,
    customerEmail,
    fromDate,
    toDate,
  ]);
  const [selectedQR, setSelectedQR] = useState<string | null>(null);


  // Fetch data on mount and when filters change
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleShareQR = (paymentId: string) => {
  const url = `${window.location.origin}/r/${paymentId}`;

  // Use Web Share API if supported
  if (navigator.share) {
    navigator
      .share({
        title: "Payment QR Code",
        text: "Scan or open this payment link:",
        url: url,
      })
      .catch((err) => console.error("Error sharing:", err));
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard! You can share it now.");
  }
};

  // Clear all filters
  const clearFilters = useCallback(() => {
    setStatus("all");
    setNetwork("all");
    setConfirmationStatus("all");
    setSearchTerm("");
    setReferenceId("");
    setCustomerEmail("");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
    setRowsPerPage(20);
  }, []);

  // Handle search button click
  const handleSearch = useCallback(() => {
    setCurrentPage(1); // Reset to first page on new search
    fetchTransactions();
  }, [fetchTransactions]);

  // Handle pagination
  const handleNextPage = useCallback(() => {
    if (currentPage < pagination.totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  }, [currentPage, pagination.totalPages]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  }, [currentPage]);

  const handleSelectType = useCallback(
    (type: "standard" | "upi") => {
      setPickerOpen(false);
      router.push(`/payment-links/new?type=${type}`);
    },
    [router]
  );

  return (
  <div className="flex h-screen bg-background">
    <Sidebar active="Transactions" />

    <div className="flex-1 flex flex-col overflow-hidden">
      <Header />

      <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Amount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$ {stats.totalAmount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.completedCount}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pendingCount}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Expired
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {stats.expiredCount}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Transactions section */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between">
              <span>Transactions</span>
              <Link href="/payment-links/new">
                <Button>
                  Create Payment Link
                </Button>
              </Link>
              <div className="flex items-center gap-3 text-sm">
                <Link href="#" className="text-primary">
                  Export
                </Link>
                <Link href="#" className="text-primary">
                  Documentation
                </Link>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Global Search */}
            <div className="flex items-end gap-3">
              <div className="flex-1 space-y-2">
                <Label>Search (Payment ID, Order ID, Hash, Address)</Label>
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search transactions..."
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch} disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Search"
                )}
              </Button>
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Network</Label>
                <Select value={network} onValueChange={setNetwork}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="All Networks" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Networks</SelectItem>
                    <SelectItem value="ETH">ETH</SelectItem>
                    <SelectItem value="BSC">BSC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Confirmation Status</Label>
                <Select
                  value={confirmationStatus}
                  onValueChange={setConfirmationStatus}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="0">Unconfirmed (0)</SelectItem>
                    <SelectItem value="1">Confirmed (1)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Reference ID (Merchant Order ID)</Label>
                <Input
                  value={referenceId}
                  onChange={(e) => setReferenceId(e.target.value)}
                  placeholder="Enter merchant order ID"
                />
              </div>

              <div className="space-y-2">
                <Label>Customer Email</Label>
                <Input
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="customer@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label>From Date</Label>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>To Date</Label>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Rows Per Page</Label>
                <Select
                  value={rowsPerPage.toString()}
                  onValueChange={(v) => setRowsPerPage(Number(v))}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={handleSearch} disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Search
              </Button>
              <Button variant="secondary" onClick={clearFilters}>
                Clear
              </Button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Payment ID</TableHead>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Reference ID</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Currency</TableHead>
                        <TableHead>Network</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Payment Link</TableHead>
                        <TableHead>Share QR</TableHead>
                        <TableHead>Confirmation</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Created At</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((tx) => (
                        <TableRow key={tx._id}>
                          <TableCell>
                            <Link
                              href={`#${tx.paymentId}`}
                              className="text-primary"
                            >
                              {tx.paymentId}
                            </Link>
                          </TableCell>
                          <TableCell>{tx.orderId}</TableCell>
                          <TableCell>{tx.merchantOrderId}</TableCell>
                          <TableCell className="text-right">
                            {Number(tx.baseAmount).toFixed(2)}
                          </TableCell>
                          <TableCell>{tx.baseCurrency}</TableCell>
                          <TableCell>{tx.network || "--"}</TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                tx.status === "Completed"
                                  ? "bg-green-100 text-green-800"
                                  : tx.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {tx.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <a
                              href={`${window.location.origin}/r/${tx.paymentId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline"
                            >
                              {`${window.location.origin}/r/${tx.paymentId}`}
                            </a>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedQR(
                                  `${window.location.origin}/r/${tx.paymentId}`
                                );
                                setQrModalOpen(true);
                              }}
                            >
                              Share QR
                            </Button>
                          </TableCell>
                          <TableCell>
                            {tx.confirmationStatus === 1 ? (
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                            ) : (
                              <span className="text-muted-foreground">
                                Unconfirmed
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {tx.customerEmail || tx.customerName || "--"}
                          </TableCell>
                          <TableCell>
                            {new Date(tx.createdAt).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                      {transactions.length === 0 && (
                        <TableRow>
                          <TableCell
                            colSpan={12}
                            className="text-center text-muted-foreground py-8"
                          >
                            No transactions found
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>

                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-sm text-muted-foreground">
                      Showing {(currentPage - 1) * rowsPerPage + 1} -{" "}
                      {Math.min(
                        currentPage * rowsPerPage,
                        pagination.totalRecords
                      )}{" "}
                      of {pagination.totalRecords} transactions
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevPage}
                        disabled={currentPage === 1 || loading}
                      >
                        Previous
                      </Button>
                      <span className="text-sm">
                        Page {currentPage} of {pagination.totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNextPage}
                        disabled={
                          currentPage === pagination.totalPages || loading
                        }
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>

    {/* QR Modal */}
    {selectedQR && (
      <Dialog open={qrModalOpen} onOpenChange={setQrModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Share QR Code</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4">
  {selectedQR && <QRCodeCanvas value={selectedQR} size={200} />}

  <Button
    onClick={() => {
      if (navigator.share) {
        navigator
          .share({
            title: "Payment QR Code",
            text: "Scan or open this payment link:",
            url: selectedQR!,
          })
          .catch((err) => console.error("Error sharing:", err));
      } else {
        navigator.clipboard.writeText(selectedQR!);
        alert("Link copied to clipboard! You can share it now.");
      }
    }}
  >
    Share
  </Button>
  <Button variant="secondary" onClick={() => setQrModalOpen(false)}>
    Close
  </Button>
</div>

        </DialogContent>
      </Dialog>
    )}
  </div>
);
}
