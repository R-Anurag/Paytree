import Transaction from "../models/transactions.js";

export const getTransactions = async (req, res) => {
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

    // Format response
    res.status(200).json({
      success: true,
      data: transactions,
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