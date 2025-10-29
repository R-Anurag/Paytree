import Store from "../models/store.js";
import Service from "../models/service.js";
import User from "../models/user.js";

// Get public store data by username
export const getPublicStore = async (req, res) => {
  try {
    const { username } = req.params;

    // Find user by username
    const user = await User.findOne({ username }).lean();
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    // Find store by user ID
    const store = await Store.findOne({ userId: user._id, isActive: true }).lean();
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found or inactive"
      });
    }

    // Get active services
    const services = await Service.find({ 
      storeId: store._id, 
      isActive: true 
    })
    .sort({ order: 1, createdAt: -1 })
    .lean();

    res.json({
      success: true,
      data: {
        storeName: store.storeName,
        bio: store.bio,
        theme: store.theme,
        username: user.username,
        merchantId: user._id,
        services: services.map(service => ({
          id: service._id,
          title: service.title,
          description: service.description,
          price: service.price,
          currency: service.currency
        }))
      }
    });
  } catch (error) {
    console.error("Error fetching public store:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch store",
      error: error.message
    });
  }
};

// Create payment for a service
export const createServicePayment = async (req, res) => {
  try {
    const { username, serviceId } = req.params;
    const { customerName, customerEmail, customerPhone } = req.body;

    // Find user and store
    const user = await User.findOne({ username }).lean();
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const store = await Store.findOne({ userId: user._id, isActive: true }).lean();
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found or inactive"
      });
    }

    // Find service
    const service = await Service.findOne({ 
      _id: serviceId, 
      storeId: store._id, 
      isActive: true 
    }).lean();
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    // Create payment request (using existing payin logic)
    const paymentData = {
      merchant: user._id,
      baseAmount: service.price,
      baseCurrency: service.currency,
      settledCurrency: service.currency,
      networkSymbol: "BSC", // Default network
      customerName: customerName || "",
      customerEmail: customerEmail || "",
      customerPhone: customerPhone || "",
      comments: `Payment for: ${service.title}`,
      paymentType: "paytree.me"
    };

    // Call existing payin controller logic
    const { createPayInRequest } = await import("../utils/createPayInRequest.js");
    const paymentResult = await createPayInRequest(paymentData);

    res.json({
      success: true,
      data: {
        paymentId: paymentResult.paymentId,
        paymentURL: paymentResult.paymentURL,
        service: {
          title: service.title,
          price: service.price,
          currency: service.currency
        }
      }
    });
  } catch (error) {
    console.error("Error creating service payment:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create payment",
      error: error.message
    });
  }
};