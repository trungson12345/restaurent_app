# 🍜 Bếp Việt – Restaurant Web App

Full-stack ứng dụng đặt đồ ăn online cho nhà hàng Việt Nam.

**Stack:** React.js · Node.js · Express · MongoDB · Axios

---

## 📁 Cấu trúc dự án

```
restaurant-app/
├── backend/                   # Node.js + Express API
│   ├── models/
│   │   ├── Category.js        # Model danh mục
│   │   ├── Product.js         # Model món ăn
│   │   ├── Order.js           # Model đơn hàng
│   │   └── User.js            # Model người dùng
│   ├── routes/
│   │   ├── auth.js            # Đăng ký / Đăng nhập
│   │   ├── categories.js      # CRUD danh mục
│   │   ├── products.js        # CRUD món ăn
│   │   ├── orders.js          # CRUD đơn hàng
│   │   └── cart.js            # Xác thực giỏ hàng
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── server.js              # Entry point
│   ├── seed.js                # Dữ liệu mẫu
│   └── .env.example
│
└── frontend/                  # React.js
    └── src/
        ├── api/index.js       # Axios config + API calls
        ├── context/
        │   ├── CartContext.jsx # Giỏ hàng (localStorage)
        │   └── AuthContext.jsx # Xác thực người dùng
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── ProductCard.jsx
        │   └── ProtectedRoute.jsx
        └── pages/
            ├── HomePage.jsx         # Trang chủ + Hero
            ├── MenuPage.jsx         # Thực đơn + lọc
            ├── ProductDetailPage.jsx
            ├── CartPage.jsx
            ├── CheckoutPage.jsx
            ├── OrderTrackingPage.jsx
            ├── AdminLoginPage.jsx
            └── AdminPage.jsx        # Dashboard quản trị
```

---

## 🚀 Hướng dẫn cài đặt

### 1. Yêu cầu
- **Node.js** >= 18
- **MongoDB** (local hoặc MongoDB Atlas)
- **npm** hoặc **yarn**

---

### 2. Backend

```bash
cd backend
npm install

# Tạo file .env từ mẫu
cp .env.example .env
# Chỉnh sửa MONGODB_URI nếu cần

# Chạy seed dữ liệu mẫu
npm run seed

# Khởi động server
npm run dev         # Development (nodemon)
npm start           # Production
```

Server chạy tại: `http://localhost:5000`

---

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

App chạy tại: `http://localhost:3000`

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/auth/register` | Đăng ký |
| POST | `/api/auth/login` | Đăng nhập |
| POST | `/api/auth/admin-login` | Đăng nhập admin |
| GET | `/api/auth/me` | Thông tin user hiện tại |

### Categories
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/categories` | Lấy tất cả danh mục |
| POST | `/api/categories` | Tạo danh mục (Admin) |
| PUT | `/api/categories/:id` | Cập nhật (Admin) |
| DELETE | `/api/categories/:id` | Xóa (Admin) |

### Products
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/products` | Danh sách món ăn (có filter/sort/paging) |
| GET | `/api/products/featured` | Món nổi bật |
| GET | `/api/products/:id` | Chi tiết món ăn |
| POST | `/api/products` | Thêm món (Admin) |
| PUT | `/api/products/:id` | Sửa món (Admin) |
| DELETE | `/api/products/:id` | Xóa món (Admin) |

### Orders
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/orders` | Tạo đơn hàng |
| GET | `/api/orders` | Tất cả đơn (Admin) |
| GET | `/api/orders/:id` | Chi tiết đơn |
| GET | `/api/orders/number/:num` | Tìm theo mã đơn |
| PUT | `/api/orders/:id/status` | Cập nhật trạng thái (Admin) |
| GET | `/api/orders/stats/summary` | Thống kê (Admin) |

---

## 🎨 Tính năng

### Khách hàng
- 🏠 Trang chủ với hero animation, món nổi bật
- 🍽️ Thực đơn với lọc theo danh mục, tìm kiếm, sắp xếp
- 🔍 Xem chi tiết từng món ăn
- 🛒 Giỏ hàng (lưu localStorage, real-time)
- 📋 Đặt hàng: ăn tại bàn / mang về / giao hàng
- 💳 Nhiều phương thức thanh toán
- 📦 Theo dõi trạng thái đơn hàng real-time

### Quản trị (`/admin`)
- 📊 Dashboard: thống kê doanh thu, đơn hàng
- 📋 Quản lý đơn hàng + cập nhật trạng thái
- 🍜 CRUD món ăn đầy đủ
- 🔐 Xác thực JWT

---

## 🔑 Tài khoản demo

```
Admin: admin@restaurant.com / admin123
```

---

## ⚙️ Biến môi trường (Backend .env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant_db
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

---

## 🛠️ Công nghệ sử dụng

| Layer | Công nghệ |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, React Hot Toast |
| Backend | Node.js, Express 4, Mongoose |
| Database | MongoDB |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Styling | CSS thuần (không dùng framework UI) |
| Font | Playfair Display + Be Vietnam Pro |
