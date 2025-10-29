import express from "express";
import { getPublicStore, createServicePayment } from "../controllers/publicStore.js";

const router = express.Router();

// Public routes (no authentication required)
router.get("/:username", getPublicStore);
router.post("/:username/service/:serviceId/pay", createServicePayment);

export default router;