import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import twilio from "twilio";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

let otpStore = {}; // { phone: { otp, name, email, password, tyltWallets, lastSent } }

// 🧠 Generate merchant ID
function generateMerchantId(prefix = "PT") {
  const random = crypto.randomBytes(9).toString("base64")
    .replace(/\+/g, "0").replace(/\//g, "0").replace(/=/g, "");
  return prefix + random;
}

// 🧠 Generate unique username
async function generateUsername(name) {
  const base = name.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  let username = base;
  let count = 0;
  while (await User.findOne({ username })) {
    count++;
    username = `${base}${count}`;
  }
  return username;
}

// ✅ Helper: Send WhatsApp OTP via Twilio
async function sendOtp(phone, otp) {
  await client.messages.create({
    from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
    to: `whatsapp:${phone}`,
    body: `Welcome to PayTree 🌳\nYour OTP is: ${otp}\nIt is valid for 5 minutes.`,
  });
}

// ✅ Utility: Cookie configuration based on environment
function getCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd, // true only in production
    sameSite: isProd ? "none" : "lax", // lax = works on localhost
    path: "/",
    maxAge: 60 * 60 * 1000, // 1 hour
  };
}

// ✅ Request OTP
export const requestOtp = async (req, res) => {
  const { name, email, password, phone, tyltWallets } = req.body;

  if (!tyltWallets || tyltWallets.length !== 4)
    return res.status(400).json({ message: "All 4 Tylt wallet addresses are required" });

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[phone] = { otp, name, email, password, tyltWallets, lastSent: Date.now() };

  try {
    await sendOtp(phone, otp);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("Twilio error:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// ✅ Resend OTP
export const resendOtp = async (req, res) => {
  const { phone } = req.body;

  if (!otpStore[phone])
    return res.status(400).json({ message: "OTP not requested yet" });

  const { lastSent } = otpStore[phone];
  const now = Date.now();

  if (now - lastSent < 60 * 1000)
    return res.status(429).json({ message: "Please wait 60 seconds before requesting again" });

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[phone].otp = otp;
  otpStore[phone].lastSent = now;

  try {
    await sendOtp(phone, otp);
    res.status(200).json({ message: "OTP resent successfully" });
  } catch (err) {
    console.error("Resend OTP Error:", err);
    res.status(500).json({ message: "Failed to resend OTP" });
  }
};

// ✅ Verify OTP → Signup
export const verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;

  if (!otpStore[phone]) return res.status(400).json({ message: "OTP not requested" });
  if (parseInt(otp) !== otpStore[phone].otp)
    return res.status(400).json({ message: "Invalid OTP" });

  const { name, email, password, tyltWallets } = otpStore[phone];
  const hashedPassword = await bcrypt.hash(password, 10);
  const merchantId = generateMerchantId();
  const username = await generateUsername(name);

  const user = await User.create({
    name,
    username,
    email,
    password: hashedPassword,
    phone,
    merchantId,
    tyltWallets,
  });

  const token = jwt.sign({ id: user._id, email: user.email, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  delete otpStore[phone];

  res.cookie("token", token, getCookieOptions());

  res.status(201).json({
    message: "Signup successful",
    user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
  });
};

// ✅ Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email, username: user.username }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, getCookieOptions());

    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Logout
export const logout = (req, res) => {
  res.clearCookie("token", getCookieOptions());
  res.status(200).json({ message: "Logged out successfully" });
};
