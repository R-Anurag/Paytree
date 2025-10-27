import express from "express";
import { login, logout, requestOtp, verifyOtp, resendOtp } from "../controllers/auth.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/request-otp", requestOtp);
router.post("/resend-otp", resendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", verifyToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

export default router;