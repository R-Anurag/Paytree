// orders-table.tsx
"use client";

import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Order {
  id: string;
  amount: number;
  attempts: number;
  receipt: string;
  createdAt: string;
  status: string;
}

export function OrdersTable() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Filters
  const [orderId, setOrderId] = useState("");
  const [receipt, setReceipt] = useState("");
  const [status, setStatus] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const API_BASE = `${process.env.NEXT_PUBLIC_API_BASE_URL}`;

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: page.toString(),
        rows: rowsPerPage.toString(),
      });

      if (orderId) params.append("orderId", orderId);
      if (receipt) params.append("receipt", receipt);
      if (status !== "all") params.append("status", status);

      const response = await fetch(`${API_BASE}/transactions/orders?${params.toString()}`);

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();

      if (data.success) {
        setOrders(data.ordersData);
        setTotalCount(data.totalCount);
      } else {
        throw new Error(data.message || "Failed to fetch orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    fetchOrders();
  };

  const handleClear = () => {
    setOrderId("");
    setReceipt("");
    setStatus("all");
    setRowsPerPage(25);
    setPage(1);
  };

  const totalPages = Math.ceil(totalCount / rowsPerPage);

  return (
    <div className="space-y-4">
      {/* Filter Inputs */}
      <div className="flex gap-3 items-end flex-wrap">
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <label className="text-sm font-medium text-foreground">Order Id</label>
          <Input placeholder="Enter order ID" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
        </div>
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <label className="text-sm font-medium text-foreground">Receipt</label>
          <Input placeholder="Enter receipt number" value={receipt} onChange={(e) => setReceipt(e.target.value)} />
        </div>
        <div className="w-40 space-y-1.5">
          <label className="text-sm font-medium text-foreground">Status</label>
          <Select value={status} onValueChange={setStatus}>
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
          <Input
            type="number"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(parseInt(e.target.value) || 25)}
          />
        </div>
        <Button onClick={handleSearch} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
        </Button>
        <Button variant="outline" onClick={handleClear}>
          Clear
        </Button>
      </div>

      {/* Orders Table */}
      <div className="border border-border rounded-lg bg-card overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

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
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/30">
                  <TableCell className="font-mono text-sm text-primary">{order.id}</TableCell>
                  <TableCell className="font-medium">${order.amount.toFixed(2)}</TableCell>
                  <TableCell>{order.attempts}</TableCell>
                  <TableCell className="text-muted-foreground">{order.receipt || "—"}</TableCell>
                  <TableCell className="text-sm">{new Date(order.createdAt).toLocaleString()}</TableCell>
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
              ))
            )}
          </TableBody>
        </Table>

        <div className="border-t border-border px-6 py-3 bg-muted/20 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {Math.min((page - 1) * rowsPerPage + 1, totalCount)} -{" "}
            {Math.min(page * rowsPerPage, totalCount)} of {totalCount}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page === 1 || loading}>
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages || loading}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
