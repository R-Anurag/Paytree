import axios from "axios";
import crypto from "crypto";

export const createPayInRequest = async (req, res) => {
  try {
    // Load credentials
    const apiKey = process.env.API_KEY;
    const apiSecret = process.env.API_SECRET;

    // Gather request parameters
    const {
      merchantOrderId = `order-${Date.now()}`,
      baseAmount = "1",
      baseCurrency = "USDT",
      settledCurrency = "USDT",
      networkSymbol = "BSC",
      callBackUrl = "https://www.test.com/callback",
      customerName = "TradingLeagues",
      comments = "Description testing",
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

    // Create compact JSON string for signature generation
    const rawPayload = JSON.stringify(requestBody);

    // Generate HMAC SHA-256 signature
    const signature = crypto
      .createHmac("sha256", apiSecret)
      .update(rawPayload)
      .digest("hex");

    // Configure headers
    const headers = {
      "Content-Type": "application/json",
      "X-TLP-APIKEY": apiKey,
      "X-TLP-SIGNATURE": signature,
    };

    // Perform POST request
    const response = await axios.post(
      "https://api.tylt.money/transactions/merchant/createPayinRequest",
      rawPayload,
      { headers }
    );

    const data = response.data;

    // Log result for debugging
    console.log("Tylt Pay-In Created:", data);

    // Respond to client with useful info
    return res.status(200).json({
      success: true,
      message: "Pay-In Request created successfully",
      paymentPage: data?.data?.paymentURL,
      orderDetails: data?.data,
    });
  } catch (error) {
    console.error("❌ Error Creating Pay-In Request:", error.response ? error.response.data : error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create Pay-In Request",
      error: error.response ? error.response.data : error.message,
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
