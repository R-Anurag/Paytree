import rateLimit from "express-rate-limit";

// Rate limiter for store API endpoints
export const storeRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: "Too many requests from this IP, please try again later."
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Stricter rate limit for store creation
export const storeCreateLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 store creation attempts per hour
  message: {
    success: false,
    message: "Too many store creation attempts, please try again later."
  },
  standardHeaders: true,
  legacyHeaders: false,
});