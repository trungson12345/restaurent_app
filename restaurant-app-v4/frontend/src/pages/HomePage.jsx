import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI, categoriesAPI } from '../api';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import './HomePage.css';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          productsAPI.getFeatured(),
          categoriesAPI.getAll(),
        ]);
        setFeaturedProducts(prodRes.data || []);
        setCategories(catRes.data || []);
      } catch {
        toast.error('Không thể tải dữ liệu');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__pattern" />
          <div className="hero__blob hero__blob--1" />
          <div className="hero__blob hero__blob--2" />
          <div className="hero__blob hero__blob--3" />
        </div>
        <div className="container hero__content">
          <div className="hero__text fade-in">
            <div className="hero__eyebrow">🌸 Ẩm thực truyền thống Việt Nam</div>
            <h1 className="hero__title">
              Hương vị <em>đậm đà</em><br />
              từ bếp gia đình
            </h1>
            <p className="hero__subtitle">
              Mỗi món ăn là một câu chuyện, mỗi bát phở là một ký ức.
              Thưởng thức hương vị quê nhà ngay tại bàn của bạn.
            </p>
            <div className="hero__actions">
              <Link to="/menu" className="btn btn-primary btn-lg">
                🍜 Xem thực đơn
              </Link>
              <a href="#featured" className="btn btn-outline btn-lg">
                ⭐ Món nổi bật
              </a>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-num">50+</span>
                <span className="hero__stat-label">Món ăn</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-num">10k+</span>
                <span className="hero__stat-label">Khách hàng</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-num">4.9★</span>
                <span className="hero__stat-label">Đánh giá</span>
              </div>
            </div>
          </div>
          <div className="hero__image-wrap fade-in">
            <div className="hero__image-ring" />
            <img
              src="https://images.unsplash.com/photo-1576577445504-6af96477db52?w=600&h=700&fit=crop"
              alt="Phở Bò"
              className="hero__image"
            />
            <div className="hero__badge hero__badge--top">
              <span>🔥</span>
              <div>
                <div className="hero__badge-title">Hot nhất hôm nay</div>
                <div className="hero__badge-sub">Phở Bò Tái Nạm</div>
              </div>
            </div>
            <div className="hero__badge hero__badge--bottom">
              <span>⚡</span>
              <div>
                <div className="hero__badge-title">Giao hàng nhanh</div>
                <div className="hero__badge-sub">Trong 30 phút</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--surface)" />
          </svg>
        </div>
      </section>

      {/* Features bar */}
      <section className="features-bar">
        <div className="container features-bar__inner">
          {[
            { icon: '🚀', title: 'Giao hàng nhanh', desc: 'Trong vòng 30 phút' },
            { icon: '🌿', title: 'Nguyên liệu tươi', desc: 'Chọn lọc mỗi ngày' },
            { icon: '👨‍🍳', title: 'Đầu bếp chuyên nghiệp', desc: 'Kinh nghiệm 10+ năm' },
            { icon: '💳', title: 'Thanh toán linh hoạt', desc: 'Tiền mặt, chuyển khoản' },
          ].map((f) => (
            <div key={f.title} className="feature-item">
              <span className="feature-item__icon">{f.icon}</span>
              <div>
                <div className="feature-item__title">{f.title}</div>
                <div className="feature-item__desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section container">
        <div className="section-header">
          <div className="section-tag">📋 Danh mục</div>
          <h2 className="section-title">Khám phá thực đơn</h2>
          <p className="section-subtitle">Từ phở truyền thống đến đồ nướng đặc sắc, chúng tôi có tất cả</p>
        </div>
        <div className="categories-grid">
          {loading
            ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="category-card skeleton" style={{ height: 100 }} />
              ))
            : categories.map((cat) => (
                <Link to={`/menu/${cat.slug}`} key={cat._id} className="category-card">
                  <span className="category-card__icon">{cat.icon}</span>
                  <span className="category-card__name">{cat.name}</span>
                </Link>
              ))
          }
        </div>
      </section>

      {/* Featured products */}
      <section className="featured-section container" id="featured">
        <div className="section-header">
          <div className="section-tag">⭐ Đặc biệt</div>
          <h2 className="section-title">Món nổi bật</h2>
          <p className="section-subtitle">Những món được yêu thích nhất tại Bếp Việt</p>
        </div>

        {loading ? (
          <div className="products-grid">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="product-card-skeleton">
                <div className="skeleton" style={{ height: 200 }} />
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="skeleton" style={{ height: 14, width: '60%' }} />
                  <div className="skeleton" style={{ height: 18, width: '90%' }} />
                  <div className="skeleton" style={{ height: 14, width: '75%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="products-grid">
            {featuredProducts.map((p, i) => (
              <div key={p._id} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <div className="empty-title">Chưa có món nổi bật</div>
          </div>
        )}

        <div className="featured-section__cta">
          <Link to="/menu" className="btn btn-primary btn-lg">
            Xem tất cả thực đơn →
          </Link>
        </div>
      </section>

      {/* About / Story */}
      <section className="story-section" id="about">
        <div className="container story-section__inner">
          <div className="story-section__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=500&fit=crop"
              alt="Bếp nhà hàng"
              className="story-section__image"
            />
            <div className="story-section__exp-badge">
              <span className="story-section__exp-num">15+</span>
              <span className="story-section__exp-label">Năm kinh nghiệm</span>
            </div>
          </div>
          <div className="story-section__text">
            <div className="section-tag">🌸 Câu chuyện của chúng tôi</div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '12px 0' }}>
              Bếp Việt –<br />Từ bếp gia đình
            </h2>
            <p className="story-section__desc">
              Bếp Việt được thành lập năm 2009 từ một gánh phở nhỏ ở Hà Nội. 
              Với công thức gia truyền được truyền qua 3 đời, chúng tôi tự hào 
              mang đến hương vị phở đích thực – nồi nước dùng ninh 8 tiếng từ 
              xương bò chọn lọc, sợi phở dai mềm và thịt bò tươi ngon.
            </p>
            <p className="story-section__desc">
              Ngày nay, chúng tôi phục vụ hơn 500 khách mỗi ngày tại TP.HCM, 
              mang theo trọn vẹn hương vị bắc vào từng bát phở nồng ấm.
            </p>
            <div className="story-section__highlights">
              {['100% nguyên liệu tươi', 'Không dùng bột ngọt', 'Phục vụ từ 7h-22h'].map((h) => (
                <div key={h} className="story-highlight">
                  <span className="story-highlight__check">✓</span>
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
