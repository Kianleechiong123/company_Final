import React from "react";
import "../../sass/Components/LandingP.scss";

const LandingP = () => {
  return (
    <div className="landing">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="logo">
          ⚡ <span>ElectroPro</span>
        </div>

        <ul className="nav-links">
          <li>Products</li>
          <li>Categories</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <div className="nav-actions">
          <div className="cart">
            🛒<span>3</span>
          </div>
          <button className="signin">Sign In</button>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-left">
          <span className="badge">● Trusted by 10,000+ Contractors</span>

          <h1>
            Power Your <br />
            <span>Projects</span> With <br />
            Pro-Grade Supplies
          </h1>

          <p>
            Premium electrical equipment, tools, and supplies delivered fast.
            From residential to industrial – we've got everything you need.
          </p>

          <div className="buttons">
            <button className="primary">Shop Now →</button>
            <button className="secondary">View Catalog</button>
          </div>

          <div className="stats">
            <div>
              <strong>50K+</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>24hr</strong>
              <span>Delivery</span>
            </div>
            <div>
              <strong>4.9★</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="hero-right">
          <div className="card">
            <div className="rings"></div>
            <div className="star floating">★</div>

            <div className="discount">
              <strong>30%</strong>
              <span>OFF</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES STRIP ===== */}
      <section className="features">
        <div className="feature-item">
          <span>✔</span>
          <div>
            <h4>Quality Guaranteed</h4>
            <p>Certified products</p>
          </div>
        </div>

        <div className="feature-item">
          <span>⚡</span>
          <div>
            <h4>Fast Shipping</h4>
            <p>Same day dispatch</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🤝</span>
          <div>
            <h4>Expert Support</h4>
            <p>24/7 assistance</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🔒</span>
          <div>
            <h4>Secure Payment</h4>
            <p>100% protected</p>
          </div>
        </div>
      </section>

      {/* ===== SHOP BY CATEGORY ===== */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <p>
          Browse our extensive selection of electrical supplies organized for
          your convenience
        </p>

        <div className="category-grid">
          <div className="cat-card">
            <div className="icon">⚡</div>
            <h4>Wiring</h4>
            <span>2,500+ Items</span>
          </div>

          <div className="cat-card">
            <div className="icon">💡</div>
            <h4>Lighting</h4>
            <span>3,200+ Items</span>
          </div>

          <div className="cat-card">
            <div className="icon">🔌</div>
            <h4>Panels</h4>
            <span>800+ Items</span>
          </div>

          <div className="cat-card">
            <div className="icon">🔧</div>
            <h4>Tools</h4>
            <span>1,500+ Items</span>
          </div>

          <div className="cat-card">
            <div className="icon">⚠</div>
            <h4>Safety</h4>
            <span>600+ Items</span>
          </div>

          <div className="cat-card">
            <div className="icon">🧪</div>
            <h4>Conduit</h4>
            <span>900+ Items</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingP;
