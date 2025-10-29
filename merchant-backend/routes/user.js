import express from "express";
import { getMerchantByUsername, getUserBalance } from "../controllers/user.js";

const router = express.Router();

router.get("/balance", getUserBalance);
router.get("/:username", getMerchantByUsername);

export default router;