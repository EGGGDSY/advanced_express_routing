import express from "express";
import { getCustomers } from "../controllers/customerController.js";

const router = express.Router();

// GET all customers with filters
router.get("/", getCustomers);

export default router;
