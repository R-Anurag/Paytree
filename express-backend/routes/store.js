import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { 
  getStoreConfig, 
  createStoreConfig, 
  updateStoreConfig 
} from "../controllers/store.js";
import {
  getServices,
  addService,
  updateService,
  deleteService,
  toggleService
} from "../controllers/storeServices.js";

const router = express.Router();

// Apply authentication middleware
router.use(verifyToken);

// Store configuration routes
router.get("/config", getStoreConfig);
router.post("/config", createStoreConfig);
router.put("/config", updateStoreConfig);

// Services management routes
router.get("/services", getServices);
router.post("/services", addService);
router.put("/services/:id", updateService);
router.delete("/services/:id", deleteService);
router.put("/services/:id/toggle", toggleService);

export default router;