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
import { Search, ChevronDown } from "lucide-react";
import { toast } from "sonner";

interface Transaction {
  orderId: string;
  merchantOrderId: string;
  baseAmount: number;
  baseAmountReceived: number;
  baseCurrency: string;
  settledCurrency: string;
  settledAmountRequested: number;
  network: string;
  depositAddress: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  comments: string;
}

interface ApiResponse {
  success: boolean;
  transactionsData: Transaction[];
  totalCount?: number;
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
  const rowsPerPage = 20;

  const fetchTransactions = async (currentPage: number) => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:8080/api/transactions?page=${currentPage}&rows=${rowsPerPage}`
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const data: ApiResponse = await response.json();
      
      if (data.success) {
        setTransactions(data.transactionsData);
        setTotalCount(data.totalCount || data.transactionsData.length);
        calculateStats(data.transactionsData);
        toast.success("Transactions loaded successfully");
      } else {
        throw new Error("API returned unsuccessful response");
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast.error("Failed to load transactions. Please try again.");
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (txns: Transaction[]) => {
    const newStats: Stats = {
      collectedAmount: 0,
      capturedCount: 0,
      refundAmount: 0,
      refundCount: 0,
      disputeAmount: 0,
      openDisputes: 0,
      underReviewDisputes: 0,
      failedCount: 0,
    };

    txns.forEach((txn) => {
      if (txn.status.toLowerCase() === "completed" || txn.status.toLowerCase() === "success") {
        newStats.collectedAmount += txn.settledAmountRequested;
        newStats.capturedCount++;
      } else if (txn.status.toLowerCase() === "failed" || txn.status.toLowerCase() === "expired") {
        newStats.failedCount++;
      }
    });

    setStats(newStats);
  };

  useEffect(() => {
    fetchTransactions(page);
  }, [page]);

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar active="Home" />
        <div className="flex-1 flex flex-col">
          <Header />
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">Loading dashboard...</p>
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
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Today
                  <ChevronDown className="h-4 w-4" />
                </Button>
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
              <Select defaultValue="today">
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Status: All</SelectItem>
                  <SelectItem value="captured">Captured</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] bg-secondary">
                  <SelectValue placeholder="Wallet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wallet: All</SelectItem>
                  <SelectItem value="eth">ETH</SelectItem>
                  <SelectItem value="bsc">BSC</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex-1 flex gap-2 min-w-[300px]">
                <Select defaultValue="order_id">
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Search by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="order_id">Order ID</SelectItem>
                    <SelectItem value="amount">Amount</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative flex-1">
                  <Input placeholder="Search" className="pr-10" />
                  <Button size="sm" className="absolute right-0 top-0 h-full rounded-l-none">
                    <Search className="h-4 w-4" />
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
