import express from "express";
import { getOrders, getTransactions, getTransactionsInPaymentLinks } from "../controllers/transactions.js";

const router = express.Router();

router.get("/", getTransactions);
router.get("/payment-links", getTransactionsInPaymentLinks);
router.get("/orders", getOrders);

export default router;