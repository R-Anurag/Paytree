import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  username: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  merchantId: { type: String, required: true },
  tyltWalletAddress: { type: String, required: true },
  twoStepEnabled: { type: Boolean, default: false },
}, { timestamps: true });

// ✅ Fix: reuse existing model if compiled
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
