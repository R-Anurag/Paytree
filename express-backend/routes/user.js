import express from "express";
import { getUserBalance } from "../controllers/user.js";

const router = express.Router();

router.get("/balance", getUserBalance);

export default router;