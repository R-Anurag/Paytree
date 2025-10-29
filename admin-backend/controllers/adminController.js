import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import axios from "axios";
import crypto from "crypto";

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

// Get all transactions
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

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [transactions, totalCount] = await Promise.all([
      Transaction.find(filter)
        .populate('merchant', 'name email merchantId username phone')
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Transaction.countDocuments(filter)
    ]);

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

// Get merchant by ID
export const getMerchantById = async (req, res) => {
  try {
    const { merchantId } = req.params;

    console.log(`Fetching merchant details for ID: ${merchantId}`);

    // Validate merchantId format
    if (!merchantId || !merchantId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid merchant ID format'
      });
    }

    const merchant = await User.findById(merchantId)
      .select('name email merchantId username phone createdAt twoStepEnabled')
      .lean();

    if (!merchant) {
      console.log(`No merchant found for ID: ${merchantId}`);
      return res.status(404).json({
        success: false,
        message: 'Merchant not found'
      });
    }

    // Calculate current month date range
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    console.log(`\n=== MERCHANT VOLUME CALCULATION DEBUG ===`);
    console.log(`Merchant ID: ${merchantId}`);
    console.log(`Merchant Name: ${merchant.name}`);
    console.log(`Current Month Range: ${monthStart.toISOString()} to ${monthEnd.toISOString()}`);

    const [stats, monthlyStats] = await Promise.all([
      // Total stats (existing)
      Transaction.aggregate([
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
      ]),
      // Monthly stats (new)
      Transaction.aggregate([
        { 
          $match: { 
            merchant: merchant._id,
            createdAt: { $gte: monthStart, $lte: monthEnd }
          }
        },
        {
          $group: {
            _id: null,
            monthlyVolume: { $sum: { $toDouble: '$baseAmount' } },
            monthlyTransactions: { $sum: 1 }
          }
        }
      ])
    ]);

    console.log('\n--- RAW AGGREGATION RESULTS ---');
    console.log('Total Stats:', stats[0]);
    console.log('Monthly Stats:', monthlyStats[0]);

    const totalVol = stats[0]?.totalVolume || 0;
    const monthlyVol = monthlyStats[0]?.monthlyVolume || 0;
    const totalTxns = stats[0]?.totalTransactions || 1;

    console.log('\n--- CALCULATED VALUES ---');
    console.log(`Raw Total Volume: ${totalVol}`);
    console.log(`Raw Monthly Volume: ${monthlyVol}`);
    console.log(`Total Transactions: ${totalTxns}`);
    console.log(`Formatted Total Volume: $${(totalVol / 1000000).toFixed(1)}M`);
    console.log(`Formatted Monthly Volume: $${(monthlyVol / 1000).toFixed(0)}K`);
    console.log(`Formatted Avg Transaction: $${(totalVol / totalTxns).toFixed(0)}`);
    console.log('==========================================\n');

    console.log(`Fetching transactions for merchant: ${merchant.name}`);
    
    // Get all transactions for accurate stats
    const transactions = await Transaction.find(
      { 
        merchant: merchant._id,
        baseAmount: { $exists: true }
      },
      'paymentId baseAmount status createdAt'
    )
    .sort({ createdAt: -1 })
    .lean();

    console.log(`Found ${transactions.length} transactions`);

    // Calculate accurate volume from all transactions
    const totalVolume = transactions.reduce((sum, tx) => {
      const amount = parseFloat(tx.baseAmount?.toString() || '0');
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0);

    console.log(`Total volume calculated: ${totalVolume}`);

    // Get recent transactions for display
    const recentTransactions = transactions.slice(0, 10);

    const merchantData = {
      id: merchant._id,
      name: merchant.name,
      email: merchant.email,
      status: merchant.twoStepEnabled ? 'active' : 'inactive',
      kycStatus: 'approved', // Default for now
      businessType: 'E-Commerce', // Default for now
      registrationDate: merchant.createdAt?.toISOString().split('T')[0] || '',
      volume: `$${(totalVolume / 1000000).toFixed(1)}M`,
      monthlyVolume: `$${(monthlyVol / 1000).toFixed(0)}K`,
      avgTransactionSize: totalVolume > 0 && transactions.length > 0 ? 
        `$${(totalVolume / transactions.length).toFixed(0)}` : '$0',
      settlementSchedule: 'Daily',
      settlementMethod: 'Bank Transfer',
      apiKey: 'sk_live_' + merchant.merchantId,
      webhookUrl: `https://api.merchant.com/webhooks/${merchant.merchantId}`,
      transactions: recentTransactions.map(tx => ({
        id: tx.paymentId,
        amount: `$${parseFloat(tx.baseAmount?.toString() || 0).toFixed(2)}`,
        status: tx.status.toLowerCase(),
        date: tx.createdAt?.toISOString().split('T')[0] || ''
      })),
      totalTransactions: transactions.length,
      totalVolume: totalVolume
    };

    res.json({
      success: true,
      data: merchantData
    });
  } catch (error) {
    console.error('Error fetching merchant:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch merchant details',
      error: error.message
    });
  }
};

// Get all merchants
// Helper function to calculate merchant volume
const calculateMerchantVolume = async (merchantId) => {
  const transactions = await Transaction.find(
    { merchant: merchantId },
    'baseAmount status'
  ).lean();

  return transactions.reduce((sum, tx) => {
    if (!tx.baseAmount) return sum;
    const amount = parseFloat(tx.baseAmount.toString());
    return sum + (isNaN(amount) ? 0 : amount);
  }, 0);
};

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

    const merchantsWithStats = await Promise.all(
      merchants.map(async (merchant) => {
        console.log(`\nCalculating stats for merchant: ${merchant.name} (${merchant._id})`);
        
        const stats = await Transaction.aggregate([
          { 
            $match: { 
              merchant: merchant._id,
              baseAmount: { $ne: null }
            }
          },
          {
            $addFields: {
              safeAmount: {
                $convert: {
                  input: "$baseAmount",
                  to: "double",
                  onError: 0
                }
              }
            }
          },
          {
            $group: {
              _id: null,
              totalTransactions: { $sum: 1 },
              totalVolume: { $sum: "$safeAmount" },
              transactions: { 
                $push: { 
                  id: "$_id",
                  status: "$status",
                  amount: "$safeAmount"
                }
              },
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
          },
          {
            $project: {
              _id: 0,
              totalTransactions: 1,
              totalVolume: { $round: ["$totalVolume", 2] },
              completedCount: 1,
              pendingCount: 1,
              expiredCount: 1,
              transactions: 1
            }
          }
        ]);

        console.log('Stats for merchant:', {
          merchantId: merchant._id,
          merchantName: merchant.name,
          transactionCount: stats[0]?.totalTransactions || 0,
          totalVolume: stats[0]?.totalVolume || 0,
          sampleTransactions: (stats[0]?.transactions || []).slice(0, 3)
        });

        return {
          ...merchant,
          status: merchant.twoStepEnabled === false ? 'blocked' : 'active',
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

// Toggle merchant status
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

// Update transaction status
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

// Get transaction details
export const getTransactionDetails = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await Transaction.findById(transactionId)
      .populate('merchant', 'name email merchantId username phone')
      .lean();

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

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

// Get transaction analytics
export const getTransactionAnalytics = async (req, res) => {
  try {
    const { period = '7d' } = req.query;
    console.log('Analytics request for period:', period);
    
    let dateFilter = {};
    const now = new Date();
    
    switch (period) {
      case '24h':
        dateFilter = { createdAt: { $gte: new Date(now.getTime() - 24 * 60 * 60 * 1000) } };
        break;
      case '7d':
        dateFilter = { createdAt: { $gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) } };
        break;
      case '30d':
        dateFilter = { createdAt: { $gte: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) } };
        break;
    }
    
    console.log('Date filter:', dateFilter);

    // First check total transactions
    const totalTransactions = await Transaction.countDocuments();
    console.log('Total transactions in DB:', totalTransactions);
    
    const [volumeByDay, networkDistribution, statusDistribution] = await Promise.all([
      // Volume by day
      Transaction.aggregate([
        { $match: dateFilter },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            volume: { $sum: { $toDouble: '$baseAmount' } },
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      // Network distribution
      Transaction.aggregate([
        { $match: dateFilter },
        {
          $group: {
            _id: '$network',
            count: { $sum: 1 },
            volume: { $sum: { $toDouble: '$baseAmount' } }
          }
        }
      ]),
      // Status distribution
      Transaction.aggregate([
        { $match: dateFilter },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ])
    ]);
    
    console.log('Volume by day results:', volumeByDay);
    console.log('Network distribution results:', networkDistribution);
    console.log('Status distribution results:', statusDistribution);

    res.json({
      success: true,
      data: {
        volumeByDay: volumeByDay.map(item => ({
          date: item._id,
          volume: item.volume,
          transactions: item.count
        })),
        networkDistribution: networkDistribution.map(item => ({
          network: item._id || 'Unknown',
          count: item.count,
          volume: item.volume,
          percentage: 0 // Will be calculated on frontend
        })),
        statusDistribution: statusDistribution.map(item => ({
          status: item._id,
          count: item.count
        }))
      }
    });
  } catch (error) {
    console.error('Error fetching transaction analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transaction analytics',
      error: error.message
    });
  }
};