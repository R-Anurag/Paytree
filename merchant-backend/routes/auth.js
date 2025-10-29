import express from "express";
import { login, logout, requestOtp, verifyOtp, resendOtp, completeBusinessInfo, completeTyltIntegration, getSignupStatus, createTestAccount } from "../controllers/auth.js";
import { verifyToken } from "../middleware/verifyToken.js";
import User from "../models/user.js";

const router = express.Router();

// Step 1: Basic account creation
router.post("/request-otp", requestOtp);
router.post("/resend-otp", resendOtp);
router.post("/verify-otp", verifyOtp);

// Step 2: Business information
router.post("/business-info", verifyToken, completeBusinessInfo);

// Step 3: Tylt integration (dummy)
router.post("/tylt-integration", verifyToken, completeTyltIntegration);

// Signup status
router.get("/signup-status", verifyToken, getSignupStatus);

// Test account
router.post("/create-test", createTestAccount);

// Authentication
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch user data" });
  }
});

export default router;
