import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

interface TransactionsTableProps {
  transactions: Transaction[];
  page: number;
  totalCount: number;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
}

export function TransactionsTable({ transactions, page, totalCount, rowsPerPage, onPageChange }: TransactionsTableProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      weekday: "short", 
      month: "short", 
      day: "numeric" 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { 
      hour: "numeric", 
      minute: "2-digit",
      hour12: true 
    });
  };

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    
    if (statusLower === "completed" || statusLower === "success") {
      return (
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
          Completed
        </Badge>
      );
    } else if (statusLower === "expired" || statusLower === "failed") {
      return (
        <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
          {status}
        </Badge>
      );
    } else if (statusLower === "pending") {
      return (
        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></span>
          Pending
        </Badge>
      );
    }
    
    return (
      <Badge variant="outline">
        {status}
      </Badge>
    );
  };

  const totalPages = Math.ceil(totalCount / rowsPerPage);

  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-medium">Order ID</TableHead>
            <TableHead className="font-medium">Deposit Address</TableHead>
            <TableHead className="font-medium">Customer Detail</TableHead>
            <TableHead className="font-medium">Created On</TableHead>
            <TableHead className="font-medium text-right">Amount</TableHead>
            <TableHead className="font-medium">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                No transactions found
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction) => (
              <TableRow key={transaction.orderId} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">
                  <div className="space-y-0.5">
                    <div className="text-primary text-sm">
                      {transaction.orderId.substring(0, 18)}...
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {transaction.merchantOrderId}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground font-mono">
                      {transaction.depositAddress.substring(0, 10)}...
                      {transaction.depositAddress.substring(transaction.depositAddress.length - 8)}
                    </div>
                    <div className="text-xs text-muted-foreground">{transaction.network}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground">
                      {transaction.customerName || "N/A"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {transaction.comments || "No comments"}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="text-sm text-foreground">
                      {formatDate(transaction.createdAt)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatTime(transaction.createdAt)}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="space-y-0.5">
                    <div className="text-sm font-medium text-foreground">
                      {transaction.settledAmountRequested} {transaction.settledCurrency}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {transaction.baseAmount} {transaction.baseCurrency}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(transaction.status)}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="border-t border-border px-6 py-3 bg-muted/20 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {(page - 1) * rowsPerPage + 1} - {Math.min(page * rowsPerPage, totalCount)} of {totalCount}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
