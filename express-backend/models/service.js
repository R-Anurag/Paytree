import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      maxlength: 500,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0.01,
      validate: {
        validator: function(value) {
          return Number.isFinite(value) && value > 0;
        },
        message: "Price must be a positive number greater than 0.01"
      }
    },
    currency: {
      type: String,
      required: true,
      enum: ["USDT", "USDC", "DAI"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Indexes for efficient queries
serviceSchema.index({ storeId: 1, isActive: 1 });
serviceSchema.index({ storeId: 1, order: 1 });

const Service = mongoose.models.Service || mongoose.model("Service", serviceSchema);

export default Service;