import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const authenticateStore = async (req, res, next) => {
  try {
    let token = req.header("Authorization")?.replace("Bearer ", "") || 
                req.cookies?.token;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided."
      });
    }

    // Clean token - remove any extra whitespace or characters
    token = token.trim();
    
    console.log('Attempting to verify token:', token.substring(0, 50) + '...');
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token decoded successfully:', decoded);
    
    // Use 'id' field as that's what the existing auth system uses
    const userId = decoded.id;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token. User not found."
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Store auth error:', error.message);
    console.error('JWT_SECRET exists:', !!process.env.JWT_SECRET);
    return res.status(401).json({
      success: false,
      message: "Invalid token."
    });
  }
};

export const validateStoreOwnership = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const Store = (await import("../models/store.js")).default;
    
    if (storeId) {
      const store = await Store.findById(storeId);
      if (!store) {
        return res.status(404).json({
          success: false,
          message: "Store not found."
        });
      }
      
      if (store.userId.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "Access denied. Not your store."
        });
      }
      
      req.store = store;
    }
    
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error during ownership validation."
    });
  }
};