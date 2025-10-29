import mongoose from "mongoose";

const settlementSchema = new mongoose.Schema(
  {
    // 1️⃣ The merchant to whom this settlement belongs
    merchant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 2️⃣ Tylt merchant reference (for API integration)
    tyltMerchantId: {
      type: String,
      required: true,
    },

    // 3️⃣ All transactions included in this settlement batch
    transactions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Transaction",
        required: true,
      },
    ],

    // 4️⃣ Total amount before commission (sum of settledAmountReceived)
    grossAmount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      default: 0,
    },

    // 5️⃣ Total commission deducted across all transactions
    totalCommission: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      default: 0,
    },

    // 6️⃣ Final amount transferred to merchant (gross - commission)
    netAmount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      default: 0,
    },

    // 7️⃣ Currency in which settlement was made
    currency: {
      type: String,
      required: true,
      default: "INR",
    },

    // 8️⃣ Transaction hash / ID of payout (if blockchain-based)
    payoutTxHash: {
      type: String,
    },

    // 9️⃣ Settlement reference ID (for external or Tylt reconciliation)
    settlementRefId: {
      type: String,
      unique: true,
      required: true,
    },

    // 🔟 Date/time when settlement was initiated
    initiatedAt: {
      type: Date,
      default: Date.now,
    },

    // 11️⃣ Date/time when settlement completed
    completedAt: {
      type: Date,
    },

    // 12️⃣ Current status of settlement
    status: {
      type: String,
      enum: ["Pending", "Processing", "Completed", "Failed"],
      default: "Pending",
    },

    // 13️⃣ Whether funds are confirmed as credited
    isCredited: {
      type: Boolean,
      default: false,
    },

    // 14️⃣ Any admin/operator remarks
    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Settlement =
  mongoose.models.Settlement || mongoose.model("Settlement", settlementSchema);

export default Settlement;
