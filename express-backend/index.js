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
    origin: isDev ? ["http://localhost:3000", "http://localhost:3001"] : process.env.CLIENT_URL,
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

app.post("/api/tylt/webhook", express.json(), async (req, res) => {
  try {
    // Step 1: Get payload and headers
    const payload = JSON.stringify(req.body, null, 2);
    const signatureHeader = req.headers["x-tlp-signature"];
    const secret = process.env.API_SECRET;

    // Step 2: Log the raw request to a file for debugging
    const logsDir = path.join(process.cwd(), "tylt_webhook_logs");
    if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

    const logFile = path.join(logsDir, `webhook_${Date.now()}.json`);
    fs.writeFileSync(logFile, payload, "utf-8");
    console.log(`📄 Saved webhook payload to ${logFile}`);

    // Step 3: Verify webhook signature
    const computedSignature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    if (signatureHeader !== computedSignature) {
      console.error("❌ Invalid Tylt webhook signature detected!");
      return res.status(401).send("Invalid signature");
    }

    const event = req.body;
    console.log("📦 Tylt Webhook Event:", event);

    // Step 4: Find and update transaction record
    const existingTransaction = await Transaction.findOne({ orderId: event.orderId });

    if (existingTransaction) {
      existingTransaction.status = event.status || existingTransaction.status;
      existingTransaction.settledAmountReceived = event.settledAmountReceived ?? existingTransaction.settledAmountReceived;
      existingTransaction.settledAmountCredited = event.settledAmountCredited ?? existingTransaction.settledAmountCredited;
      existingTransaction.isFinal = event.isFinal ?? existingTransaction.isFinal;
      existingTransaction.isCredited = event.isCredited ?? existingTransaction.isCredited;
      existingTransaction.updatedAt = new Date(event.updatedAt || Date.now());

      await existingTransaction.save();
      console.log(`✅ Updated existing transaction: ${event.orderId}`);
    } else {
      await Transaction.create({
        paymentId: `tlp_${event.orderId.slice(0, 8)}`,
        orderId: event.orderId,
        merchantOrderId: event.merchantOrderId || "",
        baseAmount: event.baseAmount,
        baseCurrency: event.baseCurrency,
        settledCurrency: event.settledCurrency,
        settledAmountRequested: event.settledAmountRequested,
        settledAmountReceived: event.settledAmountReceived || 0,
        settledAmountCredited: event.settledAmountCredited || 0,
        commission: event.commission || 0,
        network: event.network,
        depositAddress: event.depositAddress,
        status: event.status || "Pending",
        paymentURL: event.paymentURL,
        isFinal: event.isFinal || false,
        isCredited: event.isCredited || false,
        customerName: event.customerName || "",
        comments: event.comments || "",
        expiresAt: event.expiresAt || null
      });

      console.log(`✅ Created new transaction record for ${event.orderId}`);
    }

    // Step 5: Respond to Tylt
    res.status(200).send("ok");

  } catch (err) {
    console.error("❌ Webhook error:", err.message);
    res.status(500).json({
      success: false,
      message: "Webhook processing failed",
      error: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT} in ${
      isDev ? "development" : "production"
    } mode`
  );
});
