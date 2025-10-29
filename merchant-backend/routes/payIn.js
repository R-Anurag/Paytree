import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { paymentLinkCreatePayInRequest, getPayInTransactionInformation, paytreeMeCreatePayInRequest } from "../controllers/payIn.js";

const router = express.Router();

router.get("/:id", getPayInTransactionInformation);
router.post("/", verifyToken, paymentLinkCreatePayInRequest);
router.post("/paytreeMe", paytreeMeCreatePayInRequest);

export default router;
