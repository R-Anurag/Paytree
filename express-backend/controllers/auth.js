import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import twilio from "twilio";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

let otpStore = {}; // temporary store for OTPs { phone: { otp, name, email, password } }

function generateMerchantId(prefix = "PT") {
  // Generate 9 random bytes -> 12 base62 chars
  const random = crypto.randomBytes(9).toString("base64")
    .replace(/\+/g, "0") // replace non-alphanumeric
    .replace(/\//g, "0")
    .replace(/=/g, ""); 

  return prefix + random;
}

// Helper to generate a unique username from name
async function generateUsername(name) {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ""); // keep only alphanumeric

  let username = base;
  let count = 0;

  // Check uniqueness in DB
  while (await User.findOne({ username })) {
    count++;
    username = `${base}${count}`;
  }

  return username;
}

export const requestOtp = async (req, res) => {
  const { name, email, password, phone } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res.status(400).json({ message: "User already exists" });

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  // Store OTP temporarily
  otpStore[phone] = { otp, name, email, password };

  // Send OTP via WhatsApp
  try {
    await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`, // Twilio sandbox number
      to: `whatsapp:${phone}`,
      body: `Welcome to PayTree \n Your signup OTP is: ${otp}`,
    });

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

export const verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;

  if (!otpStore[phone])
    return res.status(400).json({ message: "OTP not requested" });

  if (parseInt(otp) !== otpStore[phone].otp)
    return res.status(400).json({ message: "Invalid OTP" });

  const { name, email, password } = otpStore[phone];

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const merchantId = generateMerchantId();
  const username = await generateUsername(name);

  // Create user
  const user = await User.create({ name, username, email, password: hashedPassword, phone, merchantId });

  // Generate token
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // Clear OTP store
  delete otpStore[phone];

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Set to false for HTTP in development
      sameSite: "None", // Explicitly set to None for cross-site requests in development
      maxAge: 60 * 60 * 1000,
    });

  res.status(201).json({
    message: "Signup successful",
    token,
    user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
  });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Set to false for HTTP in development
      sameSite: "None", // Explicitly set to None for cross-site requests in development
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // Set to false for HTTP in development
    sameSite: "None", // Explicitly set to None for cross-site requests in development
  });
  res.status(200).json({ message: "Logged out successfully" });
};
