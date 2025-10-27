import express from "express";
import { getOrders, getPaymentUrlById, getTransactions, getTransactionsInPaymentLinks } from "../controllers/transactions.js";

const router = express.Router();

router.get("/", getTransactions);
router.get("/payment-links", getTransactionsInPaymentLinks);
router.get("/orders", getOrders);

router.get("/payment/:paymentId", getPaymentUrlById);

export default router;