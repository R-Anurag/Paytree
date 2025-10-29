import Transaction from "../models/transactions.js";
import User from "../models/user.js";
import { createPayInRequest } from "../utils/createPayInRequest.js";

// Get PayTree.me transactions for authenticated user with server-side filtering
export const getPaytreeMeTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status, paymentId, email, limit = 25 } = req.query;

    // Build query object
    const query = {
      merchant: userId,
      paymentType: "paytree.me"
    };

    // Apply status filter
    if (status && status !== "all") {
      if (status.toLowerCase() === "captured") {
        query.status = "Completed";
      } else if (status.toLowerCase() === "failed") {
        query.status = "Failed";
      }
    }

    // Apply payment ID filter (case-insensitive partial match)
    if (paymentId) {
      query.paymentId = { $regex: paymentId, $options: "i" };
    }

    // Apply email filter (case-insensitive partial match in customer email)
    if (email) {
      query.customerEmail = { $regex: email, $options: "i" };
    }

    // Parse limit
    const limitNum = Math.max(1, parseInt(limit) || 25);

    // Fetch filtered transactions
    const transactions = await Transaction.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum);

    console.log("Fetched PayTree.me transactions:", transactions.length);

    // Calculate totals (across all transactions, not just filtered ones)
    const allTransactionsQuery = {
      merchant: userId,
      paymentType: "paytree.me"
    };

    const allTransactions = await Transaction.find(allTransactionsQuery);
    
    const totalPayments = allTransactions.filter(t => t.status === "Completed").length;
    const totalRevenue = allTransactions
      .filter(t => t.status === "Completed")
      .reduce((sum, t) => sum + parseFloat(t.settledAmountCredited || 0), 0);

    // Format transactions for response
    const formattedTransactions = transactions.map(t => ({
      id: t.paymentId,
      amount: parseFloat(t.baseAmount || 0),
      customer: `${t.customerPhone || "N/A"}\n${t.customerEmail || "N/A"}\n${t.customerName || "N/A"}`,
      createdAt: t.createdAt,
      status: t.status === "Completed" ? "Captured" : "Failed"
    }));

    res.json({
      success: true,
      data: formattedTransactions,
      totalPayments,
      totalRevenue
    });
  } catch (error) {
    console.error("Error fetching PayTree.me transactions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch transactions"
    });
  }
};

// Handle PayTree.me payment request
export const handlePaytreeMePayment = async (req, res) => {
  try {
    const { username } = req.params;
    const { amount, customerName, customerEmail, customerPhone } = req.body;

    // Find user by username
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Create payment request
    const paymentResult = await createPayInRequest({
      baseAmount: amount,
      baseCurrency: "USD",
      settledCurrency: "USDT",
      customerName,
      customerEmail,
      customerPhone,
      merchant: user._id,
      paymentType: "paytree.me"
    });

    if (!paymentResult.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to create payment request"
      });
    }

    res.json({
      success: true,
      data: {
        paymentURL: paymentResult.data.paymentURL
      }
    });
  } catch (error) {
    console.error("Error creating PayTree.me payment:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create payment"
    });
  }
};

// Get payment details by ID for redirect
export const getPaytreeMePayment = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find user by username (id is username in this case)
    const user = await User.findOne({ username: id });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Create a payment session for the user
    const paymentResult = await createPayInRequest({
      baseAmount: 10, // Default amount, should be dynamic
      baseCurrency: "USD",
      settledCurrency: "USDT",
      customerName: "PayTree.network Customer",
      merchant: user._id,
      paymentType: "paytree.me"
    });

    if (!paymentResult.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to create payment session"
      });
    }

    res.json({
      success: true,
      paymentUrl: paymentResult.data.paymentURL
    });
  } catch (error) {
    console.error("Error getting PayTree.me payment:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get payment details"
    });
  }
};