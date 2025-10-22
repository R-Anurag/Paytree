import axios from "axios";
import crypto from "crypto";

export const getTransactions = async (req, res) => {
  try {
    const apiKey = process.env.API_KEY;
    const apiSecret = process.env.API_SECRET;

    // Get pagination params from query (with defaults)
    const page = req.query.page || "1";
    const rows = req.query.rows || "20";

    // Query Parameters
    const params = { 
      rows: rows, 
      page: page 
    };
    const queryParams = new URLSearchParams(params).toString();

    // Create the HMAC SHA-256 signature
    const signature = crypto
      .createHmac('sha256', apiSecret)
      .update(JSON.stringify(params))
      .digest('hex');

    // Define headers
    const headers = {
      "X-TLP-APIKEY": apiKey,
      "X-TLP-SIGNATURE": signature
    };
    
    // Call Tylt API
    const { data } = await axios.get(
      `https://api.tylt.money/transactions/merchant/getPayinTransactionHistory?${queryParams}`, 
      { headers }
    );

    // ✅ Send back to client
    return res.status(200).json({
      success: true,
      transactionsData: data.data || [],
      totalCount: data.totalCount || 0,
      currentPage: parseInt(page),
      rowsPerPage: parseInt(rows),
      errorCode: data.errorCode,
      msg: data.msg,
    });
  } catch (error) {
    console.error("❌ Error fetching transactions:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch transactions",
      error: error.response ? error.response.data : error.message,
    });
  }
};
