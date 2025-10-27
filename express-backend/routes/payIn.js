import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { paymentLinkCreatePayInRequest, getPayInTransactionInformation } from "../controllers/payIn.js";

const router = express.Router();

router.get("/:id", getPayInTransactionInformation);
router.post("/", verifyToken, paymentLinkCreatePayInRequest);

export default router;
