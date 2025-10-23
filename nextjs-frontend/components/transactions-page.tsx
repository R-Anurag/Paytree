// transaction-page.tsx
"use client";
import { useEffect, useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { OverviewCards } from "@/components/overview-cards";
import { TransactionsTable } from "@/components/transactions-table";
import { OrdersTable } from "@/components/orders-table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Transaction {
  orderId: string;
  merchantOrderId: string;
  baseAmount: number;
  settledAmountRequested: number;
  baseCurrency: string;
  settledCurrency: string;
  network: string;
  depositAddress: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  customerEmail: string;
  comments: string;
  paymentId: string;
  transactionHash: string;
  confirmationStatus: number;
}

interface Stats {
  collectedAmount: number;
  capturedCount: number;
  refundAmount: number;
  refundCount: number;
  disputeAmount: number;
  openDisputes: number;
  underReviewDisputes: number;
  failedCount: number;
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [activeTab, setActiveTab] = useState<"payments" | "orders">("payments");
  const [stats, setStats] = useState<Stats>({
    collectedAmount: 0,
    capturedCount: 0,
    refundAmount: 0,
    refundCount: 0,
    disputeAmount: 0,
    openDisputes: 0,
    underReviewDisputes: 0,
    failedCount: 0,
  });

  // Filter states
  const [timeRange, setTimeRange] = useState("today");
  const [statusFilter, setStatusFilter] = useState("all");
  const [networkFilter, setNetworkFilter] = useState("all");
  const [searchBy, setSearchBy] = useState("order_id");
  const [searchTerm, setSearchTerm] = useState("");

  const rowsPerPage = 20;
  const API_BASE = "http://localhost:8080/api";

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      // Build query params
      const params = new URLSearchParams({
        page: page.toString(),
        rows: rowsPerPage.toString(),
        timeRange,
      });

      if (statusFilter !== "all") params.append("status", statusFilter);
      if (networkFilter !== "all") params.append("network", networkFilter);
      if (searchTerm) {
        if (searchBy === "order_id") {
          params.append("merchantOrderId", searchTerm);
        } else if (searchBy === "amount") {
          params.append("search", searchTerm);
        }
      }

      const response = await fetch(`${API_BASE}/transactions?${params.toString()}`);

      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const data = await response.json();
      console.log("Fetched transactions data:", data);

      if (data.success) {
        setTransactions(data.transactionsData);
        setTotalCount(data.totalCount);
        if (data.stats) {
          setStats(data.stats);
        }
      } else {
        throw new Error(data.message || "API returned unsuccessful response");
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast.error("Failed to load transactions. Please try again.");
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "payments") {
      fetchTransactions();
    }
  }, [page, activeTab]);

  const handleSearch = () => {
    setPage(1);
    fetchTransactions();
  };

  if (loading && transactions.length === 0) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar active="Home" />
        <div className="flex-1 flex flex-col">
          <Header />
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Home" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Overview Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-medium text-foreground">Overview</h2>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="link" className="text-primary">
                Documentation →
              </Button>
            </div>

            <OverviewCards stats={stats} />

            {/* Tabs Section */}
            <div className="border-b border-border">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab("payments")}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "payments"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Payments
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "orders"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Orders
                </button>
              </div>
            </div>

            {/* Filters Section */}
            <div className="flex flex-wrap gap-3 items-center">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Status: All</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>

              <Select value={networkFilter} onValueChange={setNetworkFilter}>
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Network" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Network: All</SelectItem>
                  <SelectItem value="eth">ETH</SelectItem>
                  <SelectItem value="bsc">BSC</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex-1 flex gap-2 min-w-[300px]">
                <Select value={searchBy} onValueChange={setSearchBy}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Search by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="order_id">Order ID</SelectItem>
                    <SelectItem value="amount">Amount</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative flex-1">
                  <Input
                    placeholder="Search"
                    className="pr-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                  <Button
                    size="sm"
                    className="absolute right-0 top-0 h-full rounded-l-none"
                    onClick={handleSearch}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Table Section */}
            {activeTab === "payments" ? (
              <TransactionsTable
                transactions={transactions}
                page={page}
                totalCount={totalCount}
                rowsPerPage={rowsPerPage}
                onPageChange={setPage}
                loading={loading}
              />
            ) : (
              <OrdersTable />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
