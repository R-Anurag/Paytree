import express from "express";

const router = express.Router();
import { getUserBalance } from "../controllers/user.js";

router.get("/balance", getUserBalance);

export default router;