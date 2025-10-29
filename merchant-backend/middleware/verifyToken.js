// middleware/verifyToken.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  console.log("Verifying request token...", req.cookies);
  const token =
    req.cookies?.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);

  console.log("Verifying token:", token); // for debugging

  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error("Token verification failed:", err.message);
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next();
  });
};
