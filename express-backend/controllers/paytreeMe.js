import Transaction from "../models/transactions.js";
import User from "../models/user.js";
import { createPayInRequest } from "../utils/createPayInRequest.js";

// Get PayTree.me transactions for authenticated user
export const getPaytreeMeTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const transactions = await Transaction.find({ 
      merchant: userId,
      paymentType: "paytree.me" 
    }).sort({ createdAt: -1 });

    const totalPayments = transactions.filter(t => t.status === "Completed").length;
    const totalRevenue = transactions
      .filter(t => t.status === "Completed")
      .reduce((sum, t) => sum + parseFloat(t.settledAmountCredited || 0), 0);

    const formattedTransactions = transactions.map(t => ({
      id: t.paymentId,
      amount: parseFloat(t.baseAmount || 0),
      customer: `${t.customerPhone || "N/A"}\n${t.customerEmail || "N/A"}`,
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