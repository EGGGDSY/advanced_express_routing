import express from "express";
import { getOrders } from "../controllers/orderController.js";

const router = express.Router();

// GET all orders with filters
router.get("/", getOrders);

export default router;
