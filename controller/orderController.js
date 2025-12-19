const Order = require ("../models/Order.js");

exports.createOrder = async (req, res) => {
  const { items, totalPrice } = req.body;

  const order = await Order.create({
    user: req.user._id,
    items,
    totalPrice,
  });

  res.json(order);
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};
