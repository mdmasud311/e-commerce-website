import orderModel from "../models/orderModel.js";
import userModel from "../models/userModels.js";

export const placeOrder = async (req, res) => {
  try {
    // Get userId from authenticated middleware
    const userId = req.userId;
    const { items, amount, address } = req.body;

    // Validate required fields
    if (!items || !amount || !address) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: items, amount, address",
      });
    }

    // Ensure items is a non-empty array
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one item",
      });
    }

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    const savedOrder = await newOrder.save();

    // Log saved order id
    console.log("Order saved, id:", savedOrder._id);

    // Clear user's cart after order
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({
      success: true,
      message: "Order Placed",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Place Order Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const userOrders = async (req, res) => {
  try {
    // Get userId from authenticated middleware
    const userId = req.userId;

    const orders = await orderModel.find({ userId });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("User Orders Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const placeOrderStripe = async (req, res) => {};

export const placeOrderRazorpay = async (req, res) => {};

export const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("User Orders Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateSatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({
      success: true,
      message: "Status Updated",
    });
  } catch (error) {
    console.error("User Orders Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
