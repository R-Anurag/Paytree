import express from "express";
import { getPayInTransactionInformation } from "../controllers/payin.js";

const router = express.Router();

router.get("/:id", getPayInTransactionInformation);

export default router;