import Store from "../models/store.js";
import Service from "../models/service.js";

// Get store configuration
export const getStoreConfig = async (req, res) => {
  try {
    const store = await Store.findOne({ userId: req.user._id });
    
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found. Create one first."
      });
    }

    res.json({
      success: true,
      data: {
        storeName: store.storeName,
        bio: store.bio,
        theme: store.theme,
        userId: req.user.username || req.user._id,
        isActive: store.isActive
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch store configuration",
      error: error.message
    });
  }
};

// Create store configuration
export const createStoreConfig = async (req, res) => {
  try {
    const { storeName, bio, theme } = req.body;

    // Check if store already exists
    const existingStore = await Store.findOne({ userId: req.user._id });
    if (existingStore) {
      return res.status(400).json({
        success: false,
        message: "Store already exists. Use update instead."
      });
    }

    const store = new Store({
      userId: req.user._id,
      storeName,
      bio: bio || "",
      theme: theme || "default"
    });

    await store.save();

    res.status(201).json({
      success: true,
      data: {
        storeName: store.storeName,
        bio: store.bio,
        theme: store.theme,
        userId: req.user.username || req.user._id,
        isActive: store.isActive
      },
      message: "Store created successfully"
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Failed to create store",
      error: error.message
    });
  }
};

// Update store configuration
export const updateStoreConfig = async (req, res) => {
  try {
    const { storeName, bio, theme } = req.body;

    const store = await Store.findOneAndUpdate(
      { userId: req.user._id },
      { storeName, bio, theme },
      { new: true, runValidators: true }
    );

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    res.json({
      success: true,
      data: {
        storeName: store.storeName,
        bio: store.bio,
        theme: store.theme,
        userId: req.user.username || req.user._id,
        isActive: store.isActive
      },
      message: "Store updated successfully"
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Failed to update store",
      error: error.message
    });
  }
};