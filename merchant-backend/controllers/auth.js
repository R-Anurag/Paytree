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

let otpStore = {}; // { phone: { otp, name, email, password, lastSent } }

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

// ✅ Step 1: Request OTP for basic account creation
export const requestOtp = async (req, res) => {
  const { name, email, password, phone } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[phone] = { otp, name, email, password, lastSent: Date.now() };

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

// ✅ Step 1: Verify OTP → Create basic account
export const verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;

  if (!otpStore[phone]) return res.status(400).json({ message: "OTP not requested" });
  if (parseInt(otp) !== otpStore[phone].otp)
    return res.status(400).json({ message: "Invalid OTP" });

  const { name, email, password } = otpStore[phone];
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
    signupStep: 1
  });

  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  delete otpStore[phone];

  res.cookie("token", token, getCookieOptions());

  res.status(201).json({
    message: "Step 1 completed successfully",
    user: { 
      id: user._id, 
      name: user.name, 
      email: user.email, 
      phone: user.phone,
      signupStep: user.signupStep
    },
  });
};

// ✅ Step 2: Business Information
export const completeBusinessInfo = async (req, res) => {
  try {
    const { businessName, businessType, address, city, state, pincode, gstNumber } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.signupStep !== 1) return res.status(400).json({ message: "Complete step 1 first" });

    user.businessInfo = {
      businessName,
      businessType,
      address,
      city,
      state,
      pincode,
      gstNumber
    };
    user.signupStep = 2;
    await user.save();

    res.status(200).json({
      message: "Business information saved successfully",
      signupStep: user.signupStep
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to save business information", error: error.message });
  }
};

// ✅ Step 3: Dummy Tylt Integration
export const completeTyltIntegration = async (req, res) => {
  try {
    const { tyltApiKey, tyltApiSecret, walletNetwork, walletAddress } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.signupStep !== 2) return res.status(400).json({ message: "Complete step 2 first" });

    // Dummy validation - accept any values
    user.tyltApiKey = tyltApiKey || "dummy_api_key";
    user.tyltApiSecret = tyltApiSecret || "dummy_api_secret";
    user.tyltWallet = {
      network: walletNetwork || "TRX",
      address: walletAddress || "TDummyAddress123456789012345678901234"
    };
    user.signupStep = 3;
    user.isSignupComplete = true;
    await user.save();

    res.status(200).json({
      message: "Signup completed successfully! Welcome to PayTree.",
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        signupStep: user.signupStep,
        isSignupComplete: user.isSignupComplete
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to complete Tylt integration", error: error.message });
  }
};

// ✅ Get signup status
export const getSignupStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('signupStep isSignupComplete businessInfo');
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      signupStep: user.signupStep,
      isSignupComplete: user.isSignupComplete,
      hasBusinessInfo: !!user.businessInfo?.businessName
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to get signup status", error: error.message });
  }
};

// ✅ Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, getCookieOptions());

    res.status(200).json({
      message: "Login successful",
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        signupStep: user.signupStep,
        isSignupComplete: user.isSignupComplete
      },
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

// ✅ Test account creation (skip step 1)
export const createTestAccount = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash("test123", 10);
    const merchantId = generateMerchantId();
    const username = await generateUsername("testuser");

    const user = await User.create({
      name: "Test User",
      username,
      email: `test${Date.now()}@test.com`,
      password: hashedPassword,
      phone: "+919999999999",
      merchantId,
      signupStep: 1
    });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, getCookieOptions());

    res.status(201).json({
      message: "Test account created",
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        signupStep: user.signupStep
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create test account", error: error.message });
  }
};
