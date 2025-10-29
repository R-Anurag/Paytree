"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { Badge } from "@/components/ui/badge";
import { X, Smartphone, Loader2 } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { PaytreeMeLinkCard } from "@/components/paytree-me-link-card";

type Row = {
  id: string;
  amount: number;
  customer: string;
  createdAt: string;
  status: "Failed" | "Captured";
};

export default function PaytreeMePage() {
  const [status, setStatus] = useState<string>("all");
  const [count, setCount] = useState<number>(25);
  const [filters, setFilters] = useState({ paymentId: "", email: "" });
  const [username, setUsername] = useState<string>("");
  const [transactions, setTransactions] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const fetchTransactions = async () => {
    try {
      setSearching(true);
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const params = new URLSearchParams();
      if (status !== "all") params.append("status", status);
      if (filters.paymentId) params.append("paymentId", filters.paymentId);
      if (filters.email) params.append("email", filters.email);
      params.append("limit", count.toString());

      const transRes = await fetch(
        `${
          process.env.NEXT_PUBLIC_API_BASE_URL
        }/paytree-me/transactions?${params.toString()}`,
        {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );

      if (transRes.ok) {
        const transData = await transRes.json();
        if (transData.success) {
          setTransactions(transData.data || []);
          setTotalPayments(transData.totalPayments || 0);
          setTotalRevenue(transData.totalRevenue || 0);
        }
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setSearching(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`,
          {
            credentials: "include",
          }
        );
        if (userRes.ok) {
          const userData = await userRes.json();
          if (userData.success && userData.user?.username) {
            setUsername(userData.user.username);
          }
        }
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    fetchTransactions();
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `https://paytree.network/@${username}`
      );
    } catch {}
  }

  async function handleShare() {
    const url = `https://paytree.network/@${username}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "PayTree.network",
          text: "Pay via my PayTree.network link",
          url,
        });
      } catch {}
    } else {
      await handleCopy();
    }
  }

  async function handleSearch() {
    await fetchTransactions();
  }

  async function clearFilters() {
    setStatus("all");
    setCount(25);
    setFilters({ paymentId: "", email: "" });
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    try {
      setSearching(true);
      const transRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paytree-me/transactions?limit=25`,
        {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      if (transRes.ok) {
        const transData = await transRes.json();
        if (transData.success) {
          setTransactions(transData.data || []);
          setTotalPayments(transData.totalPayments || 0);
          setTotalRevenue(transData.totalRevenue || 0);
        }
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="PayTree.me Link" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-2 text-foreground">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
            <h1 className="text-lg font-semibold">PayTree.me Link</h1>
          </div>

          {/* Top Charges banner */}
          <div className="rounded-md border bg-card text-card-foreground shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 md:px-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-6 w-20 bg-primary/90 rounded-l-sm" />
                  <div className="absolute inset-y-0 right-[-10px] w-0 h-0 border-y-[12px] border-y-transparent border-l-[10px] border-l-primary/90" />
                </div>
                <span className="font-semibold">Charges</span>
                <span className="text-sm text-muted-foreground">
                  A reminder on how you'll be charged for PayTree.me
                  transactions
                </span>
                <a href="#" className="text-primary text-sm font-medium">
                  View Pricing
                </a>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
                <span className="sr-only">Dismiss</span>
              </button>
            </div>
          </div>

          {/* PayTree.me Link Card */}
          <PaytreeMeLinkCard username={username} domain="paytree.network" />

          {/* Transactions summary and filters */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-6 text-sm">
                <h3 className="text-base font-semibold">Transactions</h3>
                <div className="flex items-center gap-6 text-muted-foreground">
                  <span>
                    Total Payments{" "}
                    <span className="font-medium text-foreground">
                      {totalPayments}
                    </span>
                  </span>
                  <span>
                    Total revenue{" "}
                    <span className="font-medium text-foreground">
                      $ {totalRevenue.toFixed(2)}
                    </span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[220px_180px_220px_120px_auto_auto] gap-3">
                <Input
                  placeholder="Payment Id"
                  value={filters.paymentId}
                  onChange={(e) =>
                    setFilters({ ...filters, paymentId: e.target.value })
                  }
                />
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="captured">Captured</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Email"
                  value={filters.email}
                  onChange={(e) =>
                    setFilters({ ...filters, email: e.target.value })
                  }
                />
                <Input
                  type="number"
                  min={1}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value || 1))}
                  placeholder="Count"
                />
                <Button onClick={handleSearch} disabled={searching}>
                  {searching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Search"
                  )}
                </Button>
                <Button
                  variant="secondary"
                  onClick={clearFilters}
                  disabled={searching}
                >
                  Clear
                </Button>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Payment Id</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {searching ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center text-muted-foreground"
                        >
                          <Loader2 className="h-4 w-4 animate-spin inline mr-2" />
                          Searching...
                        </TableCell>
                      </TableRow>
                    ) : transactions.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center text-muted-foreground"
                        >
                          {loading
                            ? "Loading transactions..."
                            : "No transactions found"}
                        </TableCell>
                      </TableRow>
                    ) : (
                      transactions.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell>
                            <a href="#" className="text-primary">
                              {r.id}
                            </a>
                          </TableCell>
                          <TableCell className="text-right">
                            $ {r.amount.toFixed(2)}
                          </TableCell>
                          <TableCell className="whitespace-pre-line">
                            {r.customer}
                          </TableCell>
                          <TableCell>
                            {new Date(r.createdAt).toLocaleDateString(
                              undefined,
                              {
                                year: "numeric",
                                month: "short",
                                day: "2-digit",
                              }
                            )}
                          </TableCell>
                          <TableCell>
                            {r.status === "Failed" ? (
                              <Badge variant="destructive">Failed</Badge>
                            ) : (
                              <Badge className="bg-emerald-500 text-white border-transparent">
                                Captured
                              </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
