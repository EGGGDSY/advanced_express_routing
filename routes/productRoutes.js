import express from "express";
import { getProducts } from "../controllers/productController.js";

const router = express.Router();

// GET all products (with filters)
router.get("/", getProducts);

export default router;
