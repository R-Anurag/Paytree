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
import adminRoutes from "./routes/adminRoutes.js";
import storeRoutes from "./routes/store.js";
import publicStoreRoutes from "./routes/publicStore.js";
import paytreeMeRoutes from "./routes/paytreeMe.js";
import { verifyToken } from "./middleware/verifyToken.js"; // if you have JWT middleware
import Transaction from "./models/transactions.js";
import fs from "fs";
import path from "path";
import cookieParser from "cookie-parser";

const PORT = process.env.PORT || 8080;
const isDev = process.env.NODE_ENV === "development";

const app = express();

app.post("/api/tylt/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  try {
    const rawBody = req.body.toString("utf8");
    const signatureHeader = req.headers["x-tlp-signature"];
    const secret = process.env.API_SECRET;

    // Save raw payload for debugging
    const logsDir = path.join(process.cwd(), "tylt_webhook_logs");
    if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
    const logFile = path.join(logsDir, `webhook_${Date.now()}.json`);
    fs.writeFileSync(logFile, rawBody, "utf8");
    console.log(`📄 Saved webhook payload to ${logFile}`);

    // Verify signature (optional during testing)
    const computedSignature = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    console.log("🔐 Computed Signature:", computedSignature);
    console.log("🔐 Received Signature:", signatureHeader);
    if (signatureHeader !== computedSignature) {
      console.warn("⚠️ Signature mismatch (check if Tylt signs only 'data' field). Continuing for debug...");
      // return res.status(401).send("Invalid signature"); // uncomment once verified
    }

    const event = JSON.parse(rawBody);
    const data = event.data; // ✅ extract nested payload

    if (!data || !data.orderId) {
      console.error("❌ Missing data field in webhook payload");
      return res.status(400).send("Invalid payload structure");
    }

    console.log("📦 Tylt Webhook Event:", data);

    const existingTransaction = await Transaction.findOne({ orderId: data.orderId });

    if (existingTransaction) {
      existingTransaction.status = data.status || existingTransaction.status;
      existingTransaction.settledAmountReceived = data.settledAmountReceived ?? existingTransaction.settledAmountReceived;
      existingTransaction.settledAmountCredited = data.settledAmountCredited ?? existingTransaction.settledAmountCredited;
      existingTransaction.isFinal = data.isFinal ?? existingTransaction.isFinal;
      existingTransaction.isCredited = data.isCredited ?? existingTransaction.isCredited;
      existingTransaction.updatedAt = new Date(data.updatedAt || Date.now());
      await existingTransaction.save();
      console.log(`✅ Updated transaction: ${data.orderId}`);
    } else {
      await Transaction.create({
        paymentId: `tlp_${data.orderId.slice(0, 8)}`,
        orderId: data.orderId,
        merchantOrderId: data.merchantOrderId || "",
        baseAmount: data.baseAmount,
        baseCurrency: data.baseCurrency,
        settledCurrency: data.settledCurrency,
        settledAmountRequested: data.settledAmountRequested,
        settledAmountReceived: data.settledAmountReceived || 0,
        settledAmountCredited: data.settledAmountCredited || 0,
        commission: data.commission || 0,
        network: data.network,
        depositAddress: data.depositAddress,
        status: data.status || "Pending",
        paymentURL: data.paymentURL,
        isFinal: data.isFinal || false,
        isCredited: data.isCredited || false,
        customerName: data.customerName || "",
        comments: data.comments || "",
        expiresAt: data.expiresAt || null,
      });

      console.log(`✅ Created new transaction record for ${data.orderId}`);
    }

    res.status(200).send("ok");
  } catch (err) {
    console.error("❌ Webhook error:", err.message);
    res.status(500).json({
      success: false,
      message: "Webhook processing failed",
      error: err.message,
    });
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
app.use("/api/admin", adminRoutes);
app.use("/api/store", storeRoutes);
app.use("/api/public/store", publicStoreRoutes);
app.use("/api/paytree-me", paytreeMeRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    success: true, 
    message: "PayTree Backend is running", 
    timestamp: new Date().toISOString(),
    routes: {
      admin: "/api/admin/*",
      transactions: "/api/transactions",
      merchants: "/api/merchant",
      auth: "/api/auth"
    }
  });
});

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
