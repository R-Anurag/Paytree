import express from 'express';
import {
  getAllTransactions,
  getPlatformStats,
  getAllMerchants,
  toggleMerchantStatus,
  updateTransactionStatus,
  getTransactionDetails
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
router.put('/merchants/:merchantId/status', toggleMerchantStatus);

export default router;