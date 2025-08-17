// routes/sellerRoutes.js
import express from "express";
import authUser from "../Middlewares/authUser.js"; // ✅ Auth middleware
import { updateCart } from "../Controller/cart.controller.js"; // ✅ Controller function

const router = express.Router();

// POST /api/seller/update
router.post("/update", authUser, updateCart);

export default router;
