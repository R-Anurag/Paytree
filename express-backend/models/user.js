import mongoose from "mongoose";

// ✅ Subschema for Tylt wallets
const tyltWalletSchema = new mongoose.Schema({
  network: {
    type: String,
    enum: ["TRX", "BSC", "ETH", "MATIC"],
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
});

// ✅ Main User schema
const userSchema = new mongoose.Schema(
  {
    name: { type: String },
    username: { type: String, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    merchantId: { type: String, required: true },

    // Business Information (Step 2)
    businessInfo: {
      businessName: { type: String },
      businessType: { type: String },
      address: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
      gstNumber: { type: String }
    },

    // Tylt Integration (Step 3)
    tyltApiKey: { type: String },
    tyltApiSecret: { type: String },
    tyltWallets: {
      type: [tyltWalletSchema],
      validate: {
        validator: function (wallets) {
          if (!wallets || wallets.length === 0) return true; // Allow empty during signup
          if (wallets.length !== 4) return false;

          const requiredNetworks = ["TRX", "BSC", "ETH", "MATIC"];
          const networksPresent = wallets.map((w) => w.network);

          // Ensure exactly one of each network
          const hasAll = requiredNetworks.every((n) =>
            networksPresent.includes(n)
          );
          if (!hasAll) return false;

          // No duplicates
          if (new Set(networksPresent).size !== wallets.length) return false;

          // Validate TRX format (starts with T, 34 chars total)
          const trxWallet = wallets.find((w) => w.network === "TRX");
          if (!/^T[A-Za-z0-9]{33}$/.test(trxWallet.address)) {
            throw new Error("Invalid TRX wallet address format.");
          }

          // Validate EVM-like addresses (ETH, BSC, MATIC)
          const evmWallets = wallets.filter((w) =>
            ["ETH", "BSC", "MATIC"].includes(w.network)
          );
          for (const w of evmWallets) {
            if (!/^0x[a-fA-F0-9]{40}$/.test(w.address)) {
              throw new Error(`Invalid address for ${w.network} network.`);
            }
          }

          return true;
        },
        message:
          "All 4 Tylt wallet addresses (TRX, BSC, ETH, MATIC) are required and must be valid.",
      },
    },

    // Signup Progress
    signupStep: {
      type: Number,
      default: 1,
      min: 1,
      max: 3
    },
    isSignupComplete: {
      type: Boolean,
      default: false
    },

    twoStepEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ✅ Prevent re-compilation during hot reloads
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;

