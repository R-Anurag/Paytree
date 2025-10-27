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

// controller for paytree.network/@username page

export const getMerchantByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const cleanUsername = username.replace("@", "").toLowerCase();

    const merchant = await User.findOne({ username: cleanUsername }).select(
      "_id name username tyltWallets merchantId"
    );

    if (!merchant) {
      return res
        .status(404)
        .json({ success: false, message: "Merchant not found" });
    }

    // Ensure merchant has all 4 wallets
    if (!merchant.tyltWallets || merchant.tyltWallets.length < 4) {
      return res.status(400).json({
        success: false,
        message: "Merchant Tylt wallets are incomplete or missing",
      });
    }

    return res.status(200).json({
      success: true,
      merchant,
    });
  } catch (error) {
    console.error("❌ Error fetching merchant:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching merchant",
    });
  }
};