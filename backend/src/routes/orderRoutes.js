
const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  placeOrder,
  getMyOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/", protect, placeOrder);
router.get("/mine", protect, getMyOrders);
router.patch("/:id/status", protect, updateOrderStatus);

module.exports = router;