import axios from "axios";
import crypto from "crypto";
import Transaction from "../models/transactions.js";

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

// Function to generate payment link ID
function generatePaymentLinkId() {
  const random = crypto.randomBytes(8).toString("base64url");
  return `plink_${random}`;
}

export const createPayInRequest = async (req, res) => {
  try {
    const apiKey = process.env.API_KEY;
    const apiSecret = process.env.API_SECRET;

    console.log("Creating Pay-In Request with data:", req.body);

    const {
      merchantOrderId,
      baseAmount,
      baseCurrency,
      settledCurrency,
      networkSymbol,
      callBackUrl,
      customerName,
      customerEmail,
      customerPhone,
      comments ,
    } = req.body;

    const requestBody = {
      merchantOrderId,
      baseAmount,
      baseCurrency,
      settledCurrency,
      networkSymbol,
      callBackUrl,
      customerName,
      comments,
    };

    // Create signature
    const rawPayload = JSON.stringify(requestBody);
    const signature = crypto
      .createHmac("sha256", apiSecret)
      .update(rawPayload)
      .digest("hex");

    const headers = {
      "Content-Type": "application/json",
      "X-TLP-APIKEY": apiKey,
      "X-TLP-SIGNATURE": signature,
    };

    // Call Tylt API
    const response = await axios.post(
      "https://api.tylt.money/transactions/merchant/createPayinRequest",
      rawPayload,
      { headers }
    );

    const data = response.data?.data;
    if (!data) throw new Error("Invalid response from Tylt API");

    // Generate custom paymentId
    const paymentId = generatePaymentLinkId();

    // Create new transaction document
    const transactionDoc = new Transaction({
      paymentId,
      orderId: data.orderId,
      merchantOrderId: data.merchantOrderId,
      baseAmount: data.baseAmount,
      baseCurrency: data.baseCurrency,
      settledCurrency: data.settledCurrency,
      settledAmountRequested: data.settledAmountRequested,
      settledAmountReceived: data.settledAmountReceived,
      settledAmountCredited: data.settledAmountCredited,
      commission: data.commission,
      network: data.network,
      depositAddress: data.depositAddress,
      status: data.status,
      paymentURL: data.paymentURL,
      redirectURL: data.redirectURL,
      transactions: data.transactions || [],
      expiresAt: data.expiresAt,
      isFinal: !!data.isFinal,
      isCredited: !!data.isCredited,
      customerName: data.customerName,
      customerEmail,
      customerPhone,
      comments: data.comments,
    });

    await transactionDoc.save();

    console.log("✅ Payment Document Saved:", transactionDoc.paymentId);

    return res.status(200).json({
      success: true,
      message: "Pay-In Request created successfully",
      paymentPage: data.paymentURL,
      paymentId: paymentId,
      orderDetails: data,
    });
  } catch (error) {
    console.error("❌ Error Creating Pay-In Request:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to create Pay-In Request",
      error: error.response?.data || error.message,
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
