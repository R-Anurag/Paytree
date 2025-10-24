import Transaction from "../models/transactions.js";

export const getTransactions = async (req, res) => {
  try {
    console.log("Received request with query params:", req.query);
    const {
      page = 1,
      rows = 20,
      status,
      network,
      confirmationStatus,
      merchantOrderId,
      customerEmail,
      fromDate,
      toDate,
      search,
      timeRange,
    } = req.query;

    const pageNum = parseInt(page);
    const rowsNum = parseInt(rows);
    const skip = (pageNum - 1) * rowsNum;

    // Build filter object
    const filter = {};

    if (status && status !== "all") {
      filter.status = status.charAt(0).toUpperCase() + status.slice(1);
    }

    if (network && network !== "all") {
      filter.network = network.toUpperCase();
    }

    if (confirmationStatus !== undefined && confirmationStatus !== "all") {
      filter.confirmationStatus = parseInt(confirmationStatus);
    }

    if (merchantOrderId) {
      filter.merchantOrderId = { $regex: merchantOrderId, $options: "i" };
    }

    if (customerEmail) {
      filter.customerEmail = { $regex: customerEmail, $options: "i" };
    }

    // Date range filter
    if (timeRange) {
      const now = new Date();
      let startDate;

      switch (timeRange) {
        case "today":
          startDate = new Date(now.setHours(0, 0, 0, 0));
          break;
        case "7days":
          startDate = new Date(now.setDate(now.getDate() - 7));
          break;
        case "30days":
          startDate = new Date(now.setDate(now.getDate() - 30));
          break;
      }

      if (startDate) {
        filter.createdAt = { $gte: startDate };
      }
    }

    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
    }

    // Global search across multiple fields
    if (search) {
      filter.$or = [
        { paymentId: { $regex: search, $options: "i" } },
        { orderId: { $regex: search, $options: "i" } },
        { merchantOrderId: { $regex: search, $options: "i" } },
        { transactionHash: { $regex: search, $options: "i" } },
        { depositAddress: { $regex: search, $options: "i" } },
        { fromAddress: { $regex: search, $options: "i" } },
        { customerEmail: { $regex: search, $options: "i" } },
        { customerName: { $regex: search, $options: "i" } },
      ];
    }

    // Fetch transactions with pagination
    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(rowsNum)
      .lean();

    // Get total count
    const totalCount = await Transaction.countDocuments(filter);

    // Calculate stats for all transactions matching the filter (not just the page)
    const allTransactions = await Transaction.find(filter).lean();

    const stats = {
      collectedAmount: 0,
      capturedCount: 0,
      refundAmount: 0,
      refundCount: 0,
      disputeAmount: 0,
      openDisputes: 0,
      underReviewDisputes: 0,
      failedCount: 0,
    };

    allTransactions.forEach((txn) => {
      const status = txn.status.toLowerCase();

      if (status === "completed") {
        stats.collectedAmount += parseFloat(txn.settledAmountRequested?.toString() || 0);
        stats.capturedCount++;
      } else if (status === "expired" || status === "failed") {
        stats.failedCount++;
      }
    });

    // Convert Decimal128 to numbers for frontend
    const transactionsData = transactions.map((txn) => ({
      ...txn,
      baseAmount: parseFloat(txn.baseAmount?.toString() || 0),
      settledAmountRequested: parseFloat(txn.settledAmountRequested?.toString() || 0),
      settledAmountReceived: parseFloat(txn.settledAmountReceived?.toString() || 0),
      settledAmountCredited: parseFloat(txn.settledAmountCredited?.toString() || 0),
      commission: parseFloat(txn.commission?.toString() || 0),
    }));

    res.json({
      success: true,
      transactionsData,
      totalCount,
      page: pageNum,
      rowsPerPage: rowsNum,
      totalPages: Math.ceil(totalCount / rowsNum),
      stats,
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch transactions",
      error: error.message,
    });
  }
};

export const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findOne({
      $or: [{ paymentId: id }, { orderId: id }, { _id: id }],
    }).lean();

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // Convert Decimal128 to numbers
    const transactionData = {
      ...transaction,
      baseAmount: parseFloat(transaction.baseAmount?.toString() || 0),
      settledAmountRequested: parseFloat(transaction.settledAmountRequested?.toString() || 0),
      settledAmountReceived: parseFloat(transaction.settledAmountReceived?.toString() || 0),
      settledAmountCredited: parseFloat(transaction.settledAmountCredited?.toString() || 0),
      commission: parseFloat(transaction.commission?.toString() || 0),
    };

    res.json({
      success: true,
      transaction: transactionData,
    });
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch transaction",
      error: error.message,
    });
  }
};

export const getOrders = async (req, res) => {
  try {
    const {
      page = 1,
      rows = 25,
      orderId,
      receipt,
      status,
    } = req.query;

    const pageNum = parseInt(page);
    const rowsNum = parseInt(rows);
    const skip = (pageNum - 1) * rowsNum;

    // Build filter
    const filter = {};

    if (orderId) {
      filter.orderId = { $regex: orderId, $options: "i" };
    }

    if (receipt) {
      filter.merchantOrderId = { $regex: receipt, $options: "i" };
    }

    if (status && status !== "all") {
      // Map frontend status to backend status
      if (status === "created") {
        filter.status = "Pending";
      } else if (status === "paid") {
        filter.status = "Completed";
      } else if (status === "attempted") {
        filter.$or = [
          { status: "Pending", confirmationStatus: 1 },
        ];
      }
    }

    // Fetch orders
    const orders = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(rowsNum)
      .lean();

    const totalCount = await Transaction.countDocuments(filter);

    // Format orders for frontend
    const ordersData = orders.map((order) => {
      let orderStatus = "created";

      if (order.status === "Completed") {
        orderStatus = "paid";
      } else if (order.confirmationStatus === 1) {
        orderStatus = "attempted";
      }

      return {
        id: order.orderId,
        amount: parseFloat(order.settledAmountRequested?.toString() || 0),
        attempts: order.confirmationStatus || 0,
        receipt: order.merchantOrderId || "",
        createdAt: order.createdAt,
        status: orderStatus,
      };
    });

    res.json({
      success: true,
      ordersData,
      totalCount,
      page: pageNum,
      rowsPerPage: rowsNum,
      totalPages: Math.ceil(totalCount / rowsNum),
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

export const getTransactionsInPaymentLinks = async (req, res) => {
  try {
    // Extract query parameters
    const {
      page = 1,
      rows = 20,
      status,
      network,
      confirmationStatus,
      search,
      merchantOrderId,
      customerEmail,
      fromDate,
      toDate,
    } = req.query;

    // Build filter object
    const filter = {};

    // Status filter
    if (status && status !== "all") {
      filter.status = status;
    }

    // Network filter (ETH, BSC only)
    if (network && network !== "all") {
      filter.network = network;
    }

    // Confirmation status filter
    if (confirmationStatus && confirmationStatus !== "all") {
      filter.confirmationStatus = parseInt(confirmationStatus);
    }

    // Merchant Order ID filter (referenceId in UI)
    if (merchantOrderId) {
      filter.merchantOrderId = { $regex: merchantOrderId, $options: "i" };
    }

    // Customer email filter
    if (customerEmail) {
      filter.customerEmail = { $regex: customerEmail, $options: "i" };
    }

    // Global search (searches across multiple fields)
    if (search) {
      filter.$or = [
        { paymentId: { $regex: search, $options: "i" } },
        { orderId: { $regex: search, $options: "i" } },
        { transactionHash: { $regex: search, $options: "i" } },
        { depositAddress: { $regex: search, $options: "i" } },
        { fromAddress: { $regex: search, $options: "i" } },
      ];
    }

    // Date range filter
    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) {
        filter.createdAt.$gte = new Date(fromDate);
      }
      if (toDate) {
        // Include the entire day
        const endDate = new Date(toDate);
        endDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = endDate;
      }
    }

    // Pagination
    const pageNum = parseInt(page);
    const rowsPerPage = parseInt(rows);
    const skip = (pageNum - 1) * rowsPerPage;

    // Execute query with pagination
    const [transactions, totalRecords] = await Promise.all([
      Transaction.find(filter)
        .sort({ createdAt: -1 }) // Most recent first
        .skip(skip)
        .limit(rowsPerPage)
        .lean(),
      Transaction.countDocuments(filter),
    ]);

    // Calculate stats (independent of filters for dashboard cards)
    const stats = await Transaction.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: {
            $sum: { $toDouble: "$baseAmount" },
          },
          completedCount: {
            $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] },
          },
          pendingCount: {
            $sum: { $cond: [{ $eq: ["$status", "Pending"] }, 1, 0] },
          },
          expiredCount: {
            $sum: { $cond: [{ $eq: ["$status", "Expired"] }, 1, 0] },
          },
        },
      },
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalRecords / rowsPerPage);
    const transactionsData = transactions.map(tx => ({
      ...tx,
      baseAmount: parseFloat(tx.baseAmount?.toString() || 0),
    }))

    // Format response
    res.status(200).json({
      success: true,
      data: transactionsData,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalRecords,
        rowsPerPage,
      },
      stats: stats[0] || {
        totalAmount: 0,
        completedCount: 0,
        pendingCount: 0,
        expiredCount: 0,
      },
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch transactions",
      error: error.message,
    });
  }
};

// Get Payment URL by Payment ID
export const getPaymentUrlById = async (req, res) => {
  try {
    const { paymentId } = req.params;

    // Validate
    if (!paymentId) {
      return res.status(400).json({ success: false, message: "Payment ID is required" });
    }

    // Fetch only the required field (super fast query)
    const payment = await Transaction.findOne({ paymentId }, { paymentURL: 1, _id: 0 }).lean();

    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }

    res.status(200).json({
      success: true,
      paymentUrl: payment.paymentURL,
    });
  } catch (error) {
    console.error("Error fetching payment URL:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch payment URL",
      error: error.message,
    });
  }
};
