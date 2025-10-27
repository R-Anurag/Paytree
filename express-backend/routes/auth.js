import express from "express";
import { login, logout, requestOtp, verifyOtp, resendOtp } from "../controllers/auth.js";

const router = express.Router();

router.post("/request-otp", requestOtp);
router.post("/resend-otp", resendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.post("/logout", logout);

export default router;
