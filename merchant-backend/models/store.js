import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One store per user
    },
    storeName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
      trim: true,
    },
    bio: {
      type: String,
      maxlength: 500,
      trim: true,
      default: "",
    },
    theme: {
      type: String,
      enum: ["default", "dark", "minimal", "colorful"],
      default: "default",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for efficient queries
storeSchema.index({ userId: 1 });
storeSchema.index({ isActive: 1 });

const Store = mongoose.models.Store || mongoose.model("Store", storeSchema);

export default Store;