import express from "express";
import authUser from "../Middlewares/authUser.js";
import {
  getAllOrders,
  getUserOrders,
  placeOrderCOD,
} from "../Controller/order.controller.js";
import verifySeller from "../Middlewares/auth.Seller.js";

const router = express.Router();
router.post("/cod", authUser, placeOrderCOD);
router.get("/user", authUser, getUserOrders);
router.get("/seller", verifySeller, getAllOrders);

export default router;