import express from 'express';
import {
  getAllTransactions,
  getPlatformStats,
  getAllMerchants,
  getMerchantById,
  toggleMerchantStatus,
  updateTransactionStatus,
  getTransactionDetails,
  getTransactionAnalytics
} from '../controllers/adminController.js';

const router = express.Router();

// Platform statistics
router.get('/stats', getPlatformStats);

// Transaction management
router.get('/transactions', getAllTransactions);
router.get('/transactions/:transactionId', getTransactionDetails);
router.put('/transactions/:transactionId/status', updateTransactionStatus);

// Merchant management
router.get('/merchants', getAllMerchants);
router.get('/merchants/:merchantId', getMerchantById);
router.put('/merchants/:merchantId/status', toggleMerchantStatus);

// Analytics
router.get('/analytics/transactions', getTransactionAnalytics);

export default router;