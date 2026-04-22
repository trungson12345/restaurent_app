const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order');
const Product = require('../models/Product');
const User    = require('../models/User');
const { protect, adminOnly, staffAny } = require('../middleware/auth');

const ROLE_ALLOWED = {
  admin:   ['pending','confirmed','cooking','cooked','delivering','completed','cancelled'],
  kitchen: ['confirmed','cooking','cooked'],
  shipper: ['cooked','delivering','completed'],
};

// POST /api/orders — Tạo đơn
router.post('/', protect, async (req, res) => {
  try {
    const { customer, items, orderType, tableNumber, note, paymentMethod, deliveryFee = 0 } = req.body;
    if (!items?.length) return res.status(400).json({ success: false, message: 'Đơn hàng phải có ít nhất 1 món' });

    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product?.isAvailable) return res.status(400).json({ success: false, message: `Món ${item.product} không còn phục vụ` });
      const itemSubtotal = product.price * item.quantity;
      subtotal += itemSubtotal;
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity: item.quantity, image: product.image, options: [], subtotal: itemSubtotal });
    }
    const total = subtotal + deliveryFee;
    const order = await Order.create({
      customer, items: orderItems, subtotal, deliveryFee, total,
      orderType, tableNumber, note, paymentMethod,
      statusHistory: [{ status: 'pending', note: 'Đơn hàng mới' }],
    });
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { soldCount: item.quantity } });
    }
    res.status(201).json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// GET /api/orders
router.get('/', protect, staffAny, async (req, res) => {
  try {
    const { status, orderType, paymentStatus, search, page = 1, limit = 50 } = req.query;
    const role  = req.user.role;
    const query = {};

    if (role === 'kitchen') {
      query.status = { $in: ['confirmed', 'cooking', 'cooked'] };
    } else if (role === 'shipper') {
      query.status = { $in: ['cooked', 'delivering'] };
      query.orderType = 'delivery';
    } else {
      if (status)        query.status        = status;
      if (orderType)     query.orderType     = orderType;
      if (paymentStatus) query.paymentStatus = paymentStatus;
      if (search) {
        query.$or = [
          { orderNumber:      { $regex: search, $options: 'i' } },
          { 'customer.name':  { $regex: search, $options: 'i' } },
          { 'customer.phone': { $regex: search, $options: 'i' } },
        ];
      }
    }

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort('-createdAt').skip(skip).limit(Number(limit))
      .populate('assignedShipper', 'name username');
    res.json({ success: true, data: orders, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('assignedShipper', 'name username');
    if (!order) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    res.json({ success: true, data: order });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// GET /api/orders/number/:orderNumber
router.get('/number/:orderNumber', async (req, res) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber }).populate('assignedShipper', 'name username');
    if (!order) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    res.json({ success: true, data: order });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// PUT /api/orders/:id/status
router.put('/:id/status', protect, staffAny, async (req, res) => {
  try {
    const { status, note } = req.body;
    const role    = req.user.role;
    const allowed = ROLE_ALLOWED[role] || [];
    if (!allowed.includes(status)) {
      return res.status(403).json({ success: false, message: `Role "${role}" không được đổi sang "${status}"` });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    order.status = status;
    order.statusHistory.push({ status, note: note || `Cập nhật bởi ${req.user.name} (${role})` });
    await order.save();
    res.json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT /api/orders/:id/payment
router.put('/:id/payment', protect, adminOnly, async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    order.paymentStatus = paymentStatus;
    order.statusHistory.push({ status: order.status, note: `Thanh toán: ${paymentStatus} — ${req.user.name}` });
    await order.save();
    res.json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT /api/orders/:id/assign-shipper
router.put('/:id/assign-shipper', protect, adminOnly, async (req, res) => {
  try {
    const { shipperId } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    if (shipperId) {
      const shipper = await User.findOne({ _id: shipperId, role: 'shipper', isActive: true });
      if (!shipper) return res.status(404).json({ success: false, message: 'Không tìm thấy shipper' });
      order.assignedShipper = shipperId;
      order.statusHistory.push({ status: order.status, note: `Gán shipper: ${shipper.name}` });
    } else {
      order.assignedShipper = null;
    }
    await order.save();
    await order.populate('assignedShipper', 'name username');
    res.json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// GET /api/orders/stats/summary
router.get('/stats/summary', protect, adminOnly, async (req, res) => {
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const notCancelled = { status: { $ne: 'cancelled' } };

    const [totalOrders, todayOrders, paidRevenue, pendingOrders, paidOrders, topProducts, byType] = await Promise.all([
      Order.countDocuments(notCancelled),
      Order.countDocuments({ ...notCancelled, createdAt: { $gte: today } }),
      Order.aggregate([{ $match: { ...notCancelled, paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
      Order.countDocuments({ status: { $in: ['pending', 'confirmed', 'cooking', 'cooked'] } }),
      Order.countDocuments({ ...notCancelled, paymentStatus: 'paid' }),
      // Top 5 món bán chạy — đếm tổng số lượng từng món trong các đơn
      Order.aggregate([
        { $match: notCancelled },
        { $unwind: '$items' },
        { $group: {
          _id:     '$items.name',
          count:   { $sum: '$items.quantity' },
          revenue: { $sum: '$items.subtotal' },
        }},
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Order.aggregate([
        { $match: notCancelled },
        { $group: { _id: '$orderType', count: { $sum: 1 }, revenue: { $sum: { $cond: [{ $eq: ['$paymentStatus','paid'] }, '$total', 0] } } } },
      ]),
    ]);

    const typeStats = { dine_in: { count:0, revenue:0 }, takeaway: { count:0, revenue:0 }, delivery: { count:0, revenue:0 } };
    byType.forEach((t) => { if (typeStats[t._id]) typeStats[t._id] = { count: t.count, revenue: t.revenue }; });

    res.json({ success: true, data: { totalOrders, todayOrders, paidRevenue: paidRevenue[0]?.total || 0, pendingOrders, paidOrders, topProducts, typeStats } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
