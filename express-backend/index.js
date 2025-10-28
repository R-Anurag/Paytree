import dotenv from "dotenv";
dotenv.config();

import crypto from "crypto";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/auth.js";
import transactionRoutes from "./routes/transactions.js";
import payInRoutes from "./routes/payIn.js";
import { verifyToken } from "./middleware/verifyToken.js"; // if you have JWT middleware
import Transaction from "./models/transactions.js";
import fs from "fs";
import path from "path";
import cookieParser from "cookie-parser";

const PORT = process.env.PORT || 8080;
const isDev = process.env.NODE_ENV === "development";

const app = express();
// capture raw body
app.post("/api/tylt/webhook", express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const rawBody = req.body.toString('utf8');
    const signatureHeader = req.headers["x-tlp-signature"];
    const secret = process.env.API_SECRET;

    if (!signatureHeader) return res.status(400).send("Missing signature header");

    // Save webhook logs
    const logsDir = path.join(process.cwd(), "tylt_webhook_logs");
    if (!fs.existsSync(logsDir)) await fs.promises.mkdir(logsDir, { recursive: true });
    const logFile = path.join(logsDir, `webhook_${Date.now()}.json`);
    await fs.promises.writeFile(logFile, rawBody, "utf-8");

    // Compute HMAC signature
    const computedSignature = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (signatureHeader !== computedSignature) {
      console.error("❌ Invalid Tylt webhook signature!");
      return res.status(401).send("Invalid signature");
    }

    const event = JSON.parse(rawBody);
    console.log("📦 Verified Tylt Webhook Event:", event);

    // TODO: handle event in DB here
    res.status(200).send("ok");
  } catch (err) {
    console.error("❌ Webhook error:", err);
    res.status(500).json({ success: false, message: "Webhook failed", error: err.message });
  }
});

app.use(cookieParser());
// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: isDev ? "http://localhost:3000" : process.env.CLIENT_URL,
    credentials: true, // Allow cookies to be sent
  })
);

// ✅ Use routes
app.use("/api/merchant", userRoutes);
app.use("/api/auth", authRoutes); // ✅ fixed route prefix (had .api.auth)
app.use("/api/transactions", transactionRoutes);
app.use("/api/payin", payInRoutes);

app.get("/api/dashboard", verifyToken, (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT} in ${
      isDev ? "development" : "production"
    } mode`
  );
});
