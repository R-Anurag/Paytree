import Store from "../models/store.js";
import Service from "../models/service.js";

// Get all services for user's store
export const getServices = async (req, res) => {
  try {
    const store = await Store.findOne({ userId: req.user._id });
    
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const services = await Service.find({ storeId: store._id })
      .sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      data: services.map(service => ({
        id: service._id,
        title: service.title,
        description: service.description,
        price: service.price,
        currency: service.currency,
        isActive: service.isActive,
        order: service.order
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch services",
      error: error.message
    });
  }
};

// Add new service
export const addService = async (req, res) => {
  try {
    const { title, description, price, currency } = req.body;

    const store = await Store.findOne({ userId: req.user._id });
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    // Get next order number
    const lastService = await Service.findOne({ storeId: store._id })
      .sort({ order: -1 });
    const nextOrder = lastService ? lastService.order + 1 : 1;

    const service = new Service({
      storeId: store._id,
      title,
      description,
      price,
      currency,
      order: nextOrder,
      isActive: true
    });

    await service.save();

    res.status(201).json({
      success: true,
      data: {
        id: service._id,
        title: service.title,
        description: service.description,
        price: service.price,
        currency: service.currency,
        isActive: service.isActive,
        order: service.order
      },
      message: "Service added successfully"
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
      message: "Failed to add service",
      error: error.message
    });
  }
};

// Update service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, currency } = req.body;

    const store = await Store.findOne({ userId: req.user._id });
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const service = await Service.findOneAndUpdate(
      { _id: id, storeId: store._id },
      { title, description, price, currency },
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    res.json({
      success: true,
      data: {
        id: service._id,
        title: service.title,
        description: service.description,
        price: service.price,
        currency: service.currency,
        isActive: service.isActive,
        order: service.order
      },
      message: "Service updated successfully"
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
      message: "Failed to update service",
      error: error.message
    });
  }
};

// Delete service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const store = await Store.findOne({ userId: req.user._id });
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const service = await Service.findOneAndDelete({
      _id: id,
      storeId: store._id
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    res.json({
      success: true,
      message: "Service deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete service",
      error: error.message
    });
  }
};

// Toggle service active status
export const toggleService = async (req, res) => {
  try {
    const { id } = req.params;

    const store = await Store.findOne({ userId: req.user._id });
    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const service = await Service.findOne({ _id: id, storeId: store._id });
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    service.isActive = !service.isActive;
    await service.save();

    res.json({
      success: true,
      data: {
        id: service._id,
        isActive: service.isActive
      },
      message: `Service ${service.isActive ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to toggle service status",
      error: error.message
    });
  }
};