import axios from "axios";
import crypto from "crypto";
import User from "../models/user.js";

export const getUserBalance = async (req, res) => {
  try {
    const apiKey = process.env.API_KEY;
    const apiSecret = process.env.API_SECRET;

    // Tylt API requires an empty JSON string as query body
    const queryParams = "{}";

    // Generate HMAC SHA256 signature
    const signature = crypto
      .createHmac("sha256", apiSecret)
      .update(queryParams)
      .digest("hex");

    const headers = {
      "X-TLP-APIKEY": apiKey,
      "X-TLP-SIGNATURE": signature,
    };

    // Call Tylt API
    const { data } = await axios.get(
      "https://api.tylt.money/transactions/merchant/getAccountBalance",
      { headers }
    );

    // ✅ Send back to client
    return res.status(200).json({
      success: true,
      balanceData: data.data, // the array: [{currencySymbol, balance}, ...]
      errorCode: data.errorCode,
      msg: data.msg,
    });
  } catch (error) {
    console.error("❌ Error fetching user balance:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user balance",
      error: error.response ? error.response.data : error.message,
    });
  }
};

export const getUserProfile = async (req, res) => {
  const { username } = req.params;

  try {
    const user = await User.findOne({ username }).select(
      "name username merchantId" // only public info
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};