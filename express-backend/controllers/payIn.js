import axios from "axios";
import crypto from "crypto";
import Transaction from "../models/transactions.js";
import User from "../models/user.js";
import { createPayInRequest } from "../utils/createPayInRequest.js";
import { generatePaymentId } from "../utils/generatePaymentId.js";

/**
 * Get single transaction by ID
 * GET /api/transactions/:id
 */
export const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const transaction = await Transaction.findById(id);
    
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch transaction",
      error: error.message,
    });
  }
};

export const paymentLinkCreatePayInRequest = async (req, res) => {
  try {
    // Decode merchant ID from JWT (set in verifyToken middleware)
    console.log("Request User:", req.user);
    const merchantId = req.user.id;
    if (!merchantId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Merchant ID missing in token",
      });
    }

    console.log("✅ Creating Pay-In for merchant:", merchantId);
    console.log("🧾 Payload:", req.body);

    // Combine merchant ID with client payload
    const payload = { ...req.body, merchant: merchantId, paymentType: "payment-link", callBackURL: `${process.env.BACKEND_URL}/api/tylt/callback` };

    // Call Tylt API + save transaction (handled inside createPayInRequest)
    const result = await createPayInRequest(payload);

    // Handle failure
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Tylt API Pay-In creation failed",
        error: result.error,
      });
    }

    // ✅ Success
    return res.status(200).json({
      success: true,
      message: "Pay-In Request created successfully",
      paymentPage: result.data?.paymentURL,
      paymentId: result.paymentId,
      orderDetails: result.data,
    });
  } catch (error) {
    console.error("❌ Error Creating Pay-In Request:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create Pay-In Request",
      error: error.message,
    });
  }
};

export const getPayInTransactionInformation = async (req, res) => {
  try {
    const apiKey = process.env.API_KEY;
    const secretKey = process.env.API_SECRET;

    // Validate presence of credentials
    if (!apiKey || !secretKey) {
      return res.status(400).json({
        success: false,
        message: "Missing API credentials. Check your .env file.",
      });
    }

    // Read orderId (from query/body or fallback to static for test)
    const orderId = req.params.id;

    const params = { orderId };
    const queryString = new URLSearchParams(params).toString();
    const url = `https://api.tylt.money/transactions/merchant/getPayinTransactionInformation?${queryString}`;

    // Generate HMAC-SHA256 signature
    const signaturePayload = JSON.stringify(params);
    const signature = crypto.createHmac("sha256", secretKey)
      .update(signaturePayload)
      .digest("hex");

    // Config for Axios request
    const config = {
      method: "get",
      url: url,
      headers: {
        "Content-Type": "application/json",
        "X-TLP-APIKEY": apiKey,
        "X-TLP-SIGNATURE": signature,
      },
    };

    // Execute request
    const response = await axios.request(config);
    const { data } = response;

    // Log the full response for debugging
    console.log("Tylt API Response:", JSON.stringify(data, null, 2));

    // Return formatted response
    return res.status(200).json({
      success: true,
      transactionInfo: data.data || {},
      message: data.msg || "Fetched transaction successfully.",
    });

  } catch (error) {
    console.error("❌ Error fetching Pay-In information:", error.response ? error.response.data : error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch Pay-In transaction details",
      error: error.response ? error.response.data : error.message,
    });
  }
};

export const paytreeMeCreatePayInRequest = async (req, res) => {
  try {
    const {
      merchant,
      baseAmount,
      baseCurrency,
      settledCurrency,
      networkSymbol,
      customerName,
      comments,
    } = req.body;

    if (
      !merchant ||
      !baseAmount ||
      !baseCurrency ||
      !settledCurrency ||
      !networkSymbol
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const payload = {
      merchant,
      merchantOrderId: `order-${Date.now()}`,
      baseAmount: baseAmount.toString(),
      baseCurrency,
      settledCurrency,
      networkSymbol,
      customerName,
      comments,
      paymentType: "paytree.me",
      callBackURL: `${process.env.BACKEND_URL}/api/payIn/callback`,
    };
    console.log("✅ PaytreeMe Payload:", payload);

    const response = await createPayInRequest(payload);

    if (!response.success) {
      return res.status(500).json({
        success: false,
        message: "Payment creation failed",
        error: response.error,
      });
    }

    return res.status(200).json({
      success: true,
      paymentId: response.paymentId,
      data: response.data,
    });
  } catch (err) {
    console.error("❌ PaytreeMe Controller Error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};