import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/authRoutes.js"; // ✅ fixed path

import { verifyToken } from "./middleware/verifyToken.js"; // if you have JWT middleware

const PORT = process.env.PORT || 8080;
const app = express();
const isDev = process.env.NODE_ENV === "development";

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: isDev ? "http://localhost:3000" : process.env.CLIENT_URL,
  })
);

// ✅ Use routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes); // ✅ fixed route prefix (had .api.auth)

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
