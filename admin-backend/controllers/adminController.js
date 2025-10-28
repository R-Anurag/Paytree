import Transaction from "../../express-backend/models/transactions.js";
import User from "../../express-backend/models/user.js";
import axios from "axios";
import crypto from "crypto";

// Get all transactions for admin dashboard
export const getAllTransactions = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      network,
      merchantId,
      search,
      fromDate,
      toDate,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build filter
    const filter = {};
    
    if (status && status !== 'all') filter.status = status;
    if (network && network !== 'all') filter.network = network;
    if (merchantId) filter.merchant = merchantId;
    
    if (search) {
      filter.$or = [
        { paymentId: { $regex: search, $options: 'i' } },
        { orderId: { $regex: search, $options: 'i' } },
        { merchantOrderId: { $regex: search, $options: 'i' } },
        { transactionHash: { $regex: search, $options: 'i' } },
        { customerEmail: { $regex: search, $options: 'i' } }
      ];
    }

    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [transactions, totalCount] = await Promise.all([
      Transaction.find(filter)
        .populate('merchant', 'name email merchantId username')
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Transaction.countDocuments(filter)
    ]);

    // Convert Decimal128 to numbers
    const formattedTransactions = transactions.map(tx => ({
      ...tx,
      baseAmount: parseFloat(tx.baseAmount?.toString() || 0),
      settledAmountRequested: parseFloat(tx.settledAmountRequested?.toString() || 0),
      settledAmountReceived: parseFloat(tx.settledAmountReceived?.toString() || 0),
      commission: parseFloat(tx.commission?.toString() || 0)
    }));

    res.json({
      success: true,
      data: formattedTransactions,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalCount / limitNum),
        totalRecords: totalCount,
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transactions',
      error: error.message
    });
  }
};

// Get platform statistics
export const getPlatformStats = async (req, res) => {
  try {
    const [
      totalTransactions,
      totalMerchants,
      activeMerchants,
      transactionStats,
      volumeStats,
      recentTransactions
    ] = await Promise.all([
      Transaction.countDocuments(),
      User.countDocuments(),
      User.countDocuments({ twoStepEnabled: true }),
      Transaction.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]),
      Transaction.aggregate([
        {
          $group: {
            _id: null,
            totalVolume: { $sum: { $toDouble: '$baseAmount' } },
            avgTransaction: { $avg: { $toDouble: '$baseAmount' } }
          }
        }
      ]),
      Transaction.find()
        .populate('merchant', 'name merchantId')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean()
    ]);

    // Format stats
    const statusCounts = transactionStats.reduce((acc, stat) => {
      acc[stat._id.toLowerCase()] = stat.count;
      return acc;
    }, { completed: 0, pending: 0, expired: 0 });

    const volume = volumeStats[0] || { totalVolume: 0, avgTransaction: 0 };

    res.json({
      success: true,
      stats: {
        totalTransactions,
        totalMerchants,
        activeMerchants,
        blockedMerchants: totalMerchants - activeMerchants,
        totalVolume: volume.totalVolume,
        avgTransaction: volume.avgTransaction,
        statusBreakdown: statusCounts,
        successRate: totalTransactions > 0 ? 
          ((statusCounts.completed / totalTransactions) * 100).toFixed(2) : 0
      },
      recentActivity: recentTransactions.map(tx => ({
        ...tx,
        baseAmount: parseFloat(tx.baseAmount?.toString() || 0)
      }))
    });
  } catch (error) {
    console.error('Error fetching platform stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch platform statistics',
      error: error.message
    });
  }
};

// Get all merchants
export const getAllMerchants = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { merchantId: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } }
      ];
    }

    if (status === 'active') filter.twoStepEnabled = true;
    if (status === 'blocked') filter.twoStepEnabled = false;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [merchants, totalCount] = await Promise.all([
      User.find(filter)
        .select('name email merchantId username phone createdAt twoStepEnabled')
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      User.countDocuments(filter)
    ]);

    // Get transaction stats for each merchant
    const merchantsWithStats = await Promise.all(
      merchants.map(async (merchant) => {
        const stats = await Transaction.aggregate([
          { $match: { merchant: merchant._id } },
          {
            $group: {
              _id: null,
              totalTransactions: { $sum: 1 },
              totalVolume: { $sum: { $toDouble: '$baseAmount' } },
              completedCount: {
                $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] }
              },
              pendingCount: {
                $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] }
              },
              expiredCount: {
                $sum: { $cond: [{ $eq: ['$status', 'Expired'] }, 1, 0] }
              }
            }
          }
        ]);

        return {
          ...merchant,
          status: merchant.twoStepEnabled ? 'active' : 'blocked',
          stats: stats[0] || {
            totalTransactions: 0,
            totalVolume: 0,
            completedCount: 0,
            pendingCount: 0,
            expiredCount: 0
          }
        };
      })
    );

    res.json({
      success: true,
      data: merchantsWithStats,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalCount / limitNum),
        totalRecords: totalCount,
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error fetching merchants:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch merchants',
      error: error.message
    });
  }
};

// Block/Unblock merchant
export const toggleMerchantStatus = async (req, res) => {
  try {
    const { merchantId } = req.params;
    const { action, reason } = req.body;

    const merchant = await User.findById(merchantId);
    if (!merchant) {
      return res.status(404).json({
        success: false,
        message: 'Merchant not found'
      });
    }

    const newStatus = action === 'block' ? false : true;
    
    await User.findByIdAndUpdate(merchantId, {
      twoStepEnabled: newStatus
    });

    res.json({
      success: true,
      message: `Merchant ${action}ed successfully`,
      merchant: {
        ...merchant.toObject(),
        status: newStatus ? 'active' : 'blocked'
      }
    });
  } catch (error) {
    console.error('Error updating merchant status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update merchant status',
      error: error.message
    });
  }
};

// Update transaction status manually
export const updateTransactionStatus = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { status, reason } = req.body;

    if (!['Pending', 'Completed', 'Expired'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const transaction = await Transaction.findByIdAndUpdate(
      transactionId,
      { 
        status,
        ...(reason && { comments: reason })
      },
      { new: true }
    ).populate('merchant', 'name merchantId');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      message: 'Transaction status updated successfully',
      transaction: {
        ...transaction.toObject(),
        baseAmount: parseFloat(transaction.baseAmount?.toString() || 0)
      }
    });
  } catch (error) {
    console.error('Error updating transaction status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update transaction status',
      error: error.message
    });
  }
};

// Get transaction details by ID
export const getTransactionDetails = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await Transaction.findById(transactionId)
      .populate('merchant', 'name email merchantId username')
      .lean();

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    // Try to get latest info from Tylt API if orderId exists
    let tyltInfo = null;
    if (transaction.orderId) {
      try {
        const apiKey = process.env.API_KEY;
        const secretKey = process.env.API_SECRET;
        
        const params = { orderId: transaction.orderId };
        const queryString = new URLSearchParams(params).toString();
        const url = `https://api.tylt.money/transactions/merchant/getPayinTransactionInformation?${queryString}`;
        
        const signaturePayload = JSON.stringify(params);
        const signature = crypto.createHmac('sha256', secretKey)
          .update(signaturePayload)
          .digest('hex');

        const response = await axios.get(url, {
          headers: {
            'Content-Type': 'application/json',
            'X-TLP-APIKEY': apiKey,
            'X-TLP-SIGNATURE': signature
          }
        });

        tyltInfo = response.data?.data;
      } catch (tyltError) {
        console.log('Could not fetch Tylt info:', tyltError.message);
      }
    }

    res.json({
      success: true,
      transaction: {
        ...transaction,
        baseAmount: parseFloat(transaction.baseAmount?.toString() || 0),
        settledAmountRequested: parseFloat(transaction.settledAmountRequested?.toString() || 0),
        settledAmountReceived: parseFloat(transaction.settledAmountReceived?.toString() || 0),
        commission: parseFloat(transaction.commission?.toString() || 0)
      },
      tyltInfo
    });
  } catch (error) {
    console.error('Error fetching transaction details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transaction details',
      error: error.message
    });
  }
};