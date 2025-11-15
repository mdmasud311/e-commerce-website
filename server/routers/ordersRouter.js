import express from "express";
import {
  allOrders,
  placeOrder,
  placeOrderRazorpay,
  placeOrderStripe,
  updateSatus,
  userOrders,
} from "../controllers/orderControllers.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { authUser } from "../middleware/auth.js";

export const orderRouter = express.Router();

orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/stripe", authUser, placeOrderStripe);
orderRouter.post("/razorpay", authUser, placeOrderRazorpay);

orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateSatus);

orderRouter.post("/userorders", authUser, userOrders);
