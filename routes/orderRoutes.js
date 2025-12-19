const express = require("express");
const { protect } =require("../middleware/authMiddleware.js");
const { createOrder, getMyOrders } = require("../controller/orderController.js");

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/my", protect, getMyOrders);

module.exports = router;
