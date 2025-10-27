export interface Transaction {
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

export interface ApiResponse {
  success: boolean;
  transactionsData: Transaction[];
  totalCount?: number;
}