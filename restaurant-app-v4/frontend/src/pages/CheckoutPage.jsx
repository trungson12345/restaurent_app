import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersAPI } from '../api';
import toast from 'react-hot-toast';
import './CheckoutPage.css';

const formatPrice = (p) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

const FLAT_DELIVERY_FEE = 15000;

const ORDER_TYPES = [
  { value: 'dine_in',  label: '🪑 Ăn tại quán', desc: 'Ngồi tại bàn' },
  { value: 'takeaway', label: '🥡 Mang về',      desc: 'Tự đến lấy'  },
  { value: 'delivery', label: '🛵 Giao tận nơi', desc: 'Ship đến nhà' },
];

const PAYMENT_METHODS = [
  { value: 'cash',          label: '💵 Tiền mặt'     },
  { value: 'bank_transfer', label: '🏦 Chuyển khoản' },
  { value: 'momo',          label: '📱 MoMo'          },
  { value: 'zalopay',       label: '⚡ ZaloPay'       },
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderType, setOrderType] = useState('dine_in');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '', tableNumber: '', note: '',
  });

  // Pre-fill từ tài khoản đăng nhập
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name:  user.name  || '',
        phone: user.phone || '',
        email: user.email || '',
      }));
    }
  }, [user]);

  const deliveryFee = orderType === 'delivery' ? FLAT_DELIVERY_FEE : 0;
  const total = totalPrice + deliveryFee;

  if (items.length === 0) { navigate('/cart'); return null; }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error('Vui lòng nhập họ tên và số điện thoại'); return;
    }
    if (orderType === 'delivery' && !form.address) {
      toast.error('Vui lòng nhập địa chỉ giao hàng'); return;
    }
    setLoading(true);
    try {
      const res = await ordersAPI.create({
        customer: { name: form.name, phone: form.phone, email: form.email, address: form.address },
        items: items.map((i) => ({ product: i._id, quantity: i.quantity })),
        orderType, tableNumber: form.tableNumber, note: form.note,
        paymentMethod, deliveryFee,
      });
      clearCart();
      toast.success('🎉 Đặt hàng thành công!');
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      toast.error(err.message || 'Đặt hàng thất bại, thử lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page" style={{ paddingTop: 70 }}>
      <div className="container checkout-page__inner">

        {/* User banner */}
        {user && (
          <div className="checkout-user-banner">
            <span className="checkout-user-avatar">{user.name?.[0]?.toUpperCase()}</span>
            <div>
              <div className="checkout-user-name">Xin chào, <strong>{user.name}</strong> 👋</div>
              <div className="checkout-user-email">Thông tin đã được điền tự động từ tài khoản của bạn</div>
            </div>
          </div>
        )}

        <h1 className="checkout-page__title">📋 Xác nhận đơn hàng</h1>

        <form onSubmit={handleSubmit} className="checkout-layout">
          <div className="checkout-form">

            {/* Hình thức đặt hàng */}
            <div className="checkout-section">
              <h3 className="checkout-section__title">Hình thức đặt hàng</h3>
              <div className="order-type-grid">
                {ORDER_TYPES.map((t) => (
                  <button key={t.value} type="button"
                    className={`order-type-btn ${orderType === t.value ? 'active' : ''}`}
                    onClick={() => setOrderType(t.value)}>
                    <span className="order-type-btn__label">{t.label}</span>
                    <span className="order-type-btn__desc">{t.desc}</span>
                  </button>
                ))}
              </div>

              {/* Thông báo giao hàng — chỉ hiện khi chọn delivery */}
              {orderType === 'delivery' && (
                <div className="delivery-notice">
                  <div className="delivery-notice__row">
                    <span className="delivery-notice__icon">🛵</span>
                    <div>
                      <div className="delivery-notice__fee">
                        Phí giao hàng cố định: <strong>{formatPrice(FLAT_DELIVERY_FEE)}</strong>
                      </div>
                      <div className="delivery-notice__limit">
                        ⚠️ Chúng tôi chỉ giao trong bán kính <strong>10 km</strong> từ quán
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Thông tin khách hàng */}
            <div className="checkout-section">
              <h3 className="checkout-section__title">Thông tin khách hàng</h3>
              <div className="checkout-form__grid">
                <div className="form-group">
                  <label className="form-label">Họ và tên *</label>
                  <input name="name" value={form.name} onChange={handleChange}
                    placeholder="Nguyễn Văn A" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Số điện thoại *</label>
                  <input name="phone" value={form.phone} onChange={handleChange}
                    placeholder="0901 234 567" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="email@example.com" className="form-input" />
                </div>
                {orderType === 'dine_in' && (
                  <div className="form-group">
                    <label className="form-label">Số bàn</label>
                    <input name="tableNumber" value={form.tableNumber} onChange={handleChange}
                      placeholder="Ví dụ: Bàn 5" className="form-input" />
                  </div>
                )}
                {orderType === 'delivery' && (
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label className="form-label">Địa chỉ giao hàng *</label>
                    <input name="address" value={form.address} onChange={handleChange}
                      placeholder="Số nhà, đường, phường, quận..."
                      className="form-input" required />
                  </div>
                )}
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">Ghi chú</label>
                  <textarea name="note" value={form.note} onChange={handleChange}
                    placeholder="Yêu cầu đặc biệt, dị ứng thức ăn..."
                    className="form-input" rows={3} style={{ resize: 'vertical' }} />
                </div>
              </div>
            </div>

            {/* Thanh toán */}
            <div className="checkout-section">
              <h3 className="checkout-section__title">Phương thức thanh toán</h3>
              <div className="payment-grid">
                {PAYMENT_METHODS.map((m) => (
                  <button key={m.value} type="button"
                    className={`payment-btn ${paymentMethod === m.value ? 'active' : ''}`}
                    onClick={() => setPaymentMethod(m.value)}>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="checkout-summary">
            <div className="checkout-summary__card">
              <h3 className="checkout-summary__title">Đơn hàng của bạn</h3>
              <div className="checkout-items">
                {items.map((item) => (
                  <div key={item._id} className="checkout-item">
                    <img src={item.image || ''} alt={item.name} className="checkout-item__img"
                      onError={(e) => (e.target.style.display = 'none')} />
                    <div className="checkout-item__info">
                      <span className="checkout-item__name">{item.name}</span>
                      <span className="checkout-item__qty">×{item.quantity}</span>
                    </div>
                    <span className="checkout-item__price">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="checkout-summary__divider" />

              <div className="checkout-summary__rows">
                <div className="checkout-summary__row">
                  <span>Tạm tính</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="checkout-summary__row">
                    <span>Phí giao hàng</span>
                    <span>{formatPrice(FLAT_DELIVERY_FEE)}</span>
                  </div>
                )}
                <div className="checkout-summary__row checkout-summary__row--total">
                  <span>Tổng cộng</span>
                  <span className="price">{formatPrice(total)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                {loading
                  ? <><span className="spinner spinner-sm" /> Đang xử lý...</>
                  : '✓ Xác nhận đặt hàng'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
