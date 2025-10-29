import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { 
  getPaytreeMeTransactions, 
  handlePaytreeMePayment, 
  getPaytreeMePayment 
} from "../controllers/paytreeMe.js";

const router = express.Router();

// Protected routes (require authentication)
router.get("/transactions", verifyToken, getPaytreeMeTransactions);

// Public routes
router.post("/:username/pay", handlePaytreeMePayment);
router.get("/:id", getPaytreeMePayment);

export default router;