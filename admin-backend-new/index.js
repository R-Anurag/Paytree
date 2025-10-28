import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import adminRoutes from "./routes/adminRoutes.js";

const PORT = process.env.PORT || 8081;
const isDev = process.env.NODE_ENV === "development";

const app = express();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Admin Backend: MongoDB connected successfully"))
  .catch((err) => console.error("❌ Admin Backend: MongoDB connection failed:", err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: isDev ? ["http://localhost:3001"] : process.env.CLIENT_URL,
    credentials: true,
  })
);

// Admin routes
app.use("/api/admin", adminRoutes);

// Health check endpoint
app.get("/api/health", async (req, res) => {
  try {
    const Transaction = (await import('./models/Transaction.js')).default;
    const transactionCount = await Transaction.countDocuments();
    
    res.json({ 
      success: true, 
      message: "PayTree Admin Backend is running", 
      timestamp: new Date().toISOString(),
      database: {
        connected: mongoose.connection.readyState === 1,
        transactionCount
      },
      routes: {
        stats: "/api/admin/stats",
        transactions: "/api/admin/transactions",
        merchants: "/api/admin/merchants",
        analytics: "/api/admin/analytics/transactions"
      }
    });
  } catch (error) {
    res.json({ 
      success: false, 
      message: "PayTree Admin Backend is running but database error", 
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `🚀 Admin Backend running on port ${PORT} in ${
      isDev ? "development" : "production"
    } mode`
  );
});