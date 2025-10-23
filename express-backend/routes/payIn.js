import express from "express";
import { createPayInRequest, getPayInTransactionInformation } from "../controllers/payin.js";

const router = express.Router();

router.get("/:id", getPayInTransactionInformation);
router.post("/", createPayInRequest);

export default router;