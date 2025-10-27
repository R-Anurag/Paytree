// utils/generatePaymentId.js
import crypto from "crypto";

export function generatePaymentId() {
  const random = crypto.randomBytes(8).toString("base64url");
  return `plink_${random}`;
}
