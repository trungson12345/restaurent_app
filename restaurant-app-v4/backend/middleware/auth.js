const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    if (!token) return res.status(401).json({ success: false, message: 'Chưa đăng nhập' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) return res.status(401).json({ success: false, message: 'Tài khoản không tồn tại' });
    if (!req.user.isActive) return res.status(403).json({ success: false, message: 'Tài khoản đã bị khóa' });
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Token không hợp lệ' });
  }
};

// Admin only (full control, user management, etc.)
exports.adminOnly = (req, res, next) => {
  if (req.user?.role === 'admin') return next();
  res.status(403).json({ success: false, message: 'Chỉ Admin mới có quyền này' });
};

// Alias for superAdmin = adminOnly
exports.superAdmin = exports.adminOnly;

// Any internal staff (admin, kitchen, shipper)
exports.staffAny = (req, res, next) => {
  if (['admin', 'kitchen', 'shipper'].includes(req.user?.role)) return next();
  res.status(403).json({ success: false, message: 'Không có quyền truy cập' });
};
