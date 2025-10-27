import axios from "axios";
import crypto from "crypto";
import Transaction from "../models/transactions.js";
import { generatePaymentId } from "./generatePaymentId.js";
import dotenv from "dotenv";
dotenv.config();

export const createPayInRequest = async (payload) => {
  try {
    const apiKey = process.env.API_KEY;
    const apiSecret = process.env.API_SECRET;

    const rawPayload = JSON.stringify(payload);
    console.log("Raw Payload:", rawPayload);
    const signature = crypto
      .createHmac("sha256", apiSecret)
      .update(rawPayload)
      .digest("hex");

    const headers = {
      "Content-Type": "application/json",
      "X-TLP-APIKEY": apiKey,
      "X-TLP-SIGNATURE": signature,
    };

    // ✅ Call Tylt API
    const response = await axios.post(
      "https://api.tylt.money/transactions/merchant/createPayinRequest",
      rawPayload,
      { headers }
    );

    const data = response.data?.data;
    if (!data) throw new Error("Invalid response from Tylt API");

    const paymentId = generatePaymentId();

    // ✅ Save Transaction to MongoDB
    const transactionDoc = new Transaction({
      ...data, // Spread first
      paymentId,
      merchant: payload.merchant, // ✅ Always override afterward
      paymentType: payload.paymentType || "payment-link",
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      comments: payload.comments,
    });

    await transactionDoc.save();

    return { success: true, paymentId, data };
  } catch (err) {
    console.error("❌ Tylt Payin Error:", err.response?.data || err.message);
    return { success: false, error: err.response?.data || err.message };
  }
};
