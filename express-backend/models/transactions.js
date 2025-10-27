import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    paymentId: {
      type: String,
      required: true,
      unique: true,
    },
    merchant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    merchantOrderId: {
      type: String,
      required: true,
    },
    baseAmount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    baseCurrency: {
      type: String,
      required: true,
    },
    settledCurrency: {
      type: String,
      required: true,
    },
    settledAmountRequested: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    settledAmountReceived: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0,
    },
    settledAmountCredited: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0,
    },
    commission: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0,
    },
    network: {
      type: String,
    },
    depositAddress: {
      type: String,
    },
    fromAddress: {
      type: String,
    },
    transactionHash: {
      type: String,
    },
    confirmationStatus: {
        type: Number,
        default: 0,
        enum: [0, 1]
    },
    status: {
      type: String,
      enum: [
        "Expired",
        "Completed",
        "Pending",
      ],
      default: "Pending",
    },
    paymentURL: {
      type: String,
    },
    redirectURL: {
      type: String,
    },
    transactions: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    expiresAt: {
      type: Date,
    },
    isFinal: {
      type: Boolean,
      default: false,
    },
    isCredited: {
      type: Boolean,
      default: false,
    },
    customerName: {
      type: String,
    },
    customerEmail: {
      type: String,
    },
    customerPhone: {
      type: String,
    },
    comments: {
      type: String,
    },
    paymentType: {
      type: String,
      enum: ["paytree.me", "payment-link"],
      required: true,
    },
    isSettled: {
      type: Boolean,
      default: false,
    }
  },
  {
    timestamps: true,
  }
);

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
