import React from "react";
import "../../sass/Components/Products.scss";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="admin">
      {/* SIDEBAR (SAME AS ADMIN HOME) */}
      <aside className="sidebar">
        <div className="logo">
          ⚡ <div>
            <h2>PowerGrid</h2>
            <span>Admin Panel</span>
          </div>
        </div>

        <ul className="menu">
          <li>
            <Link to="/admin-home">🏠 Dashboard</Link>
          </li>
          <li>
            <Link to="/admin/products">📦 Products</Link>
          </li>
          <li>🛒 Orders</li>
          <li>📊 Inventory</li>
          <li>📈 Analytics</li>
          <li>⚙ Settings</li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <div>
            <h1>Products Management</h1>
            <p>Welcome back, Admin</p>
          </div>
          <button className="add-btn">+ Add Product</button>
        </div>

        {/* CATEGORY FILTER */}
        <div className="category-tabs">
          <button className="active">All</button>
          <button>Cables</button>
          <button>Breakers</button>
          <button>Transformers</button>
          <button>Switches</button>
          <button>Safety</button>
        </div>

        {/* PRODUCTS GRID */}
        <div className="products-grid">
          <div className="product-card">
            <img src="/images/copper-wire.png" alt="Copper Wire" />
            <h3>Copper Wire 10AWG</h3>
            <p>SKU: CW-10AWG-500</p>
            <h2>$375.00</h2>
            <span className="stock">245 in stock</span>

            <div className="actions">
              <button className="edit">Edit</button>
              <button className="delete">Delete</button>
            </div>
          </div>

          <div className="product-card">
            <img src="/images/copper-wire.png" alt="Copper Wire" />
            <h3>THHN Wire 14AWG</h3>
            <p>SKU: THHN-14AWG-500</p>
            <h2>$45.00</h2>
            <span className="stock">120 in stock</span>

            <div className="actions">
              <button className="edit">Edit</button>
              <button className="delete">Delete</button>
            </div>
          </div>


            <div className="product-card">
  <img src="/images/copper-wire.png" alt="Copper Wire" />
            <h3>Circuit Breaker 200A</h3>
            <p>SKU: CB-200A-IND</p>
            <h2>$285.00</h2>
            <span className="stock">189 in stock</span>

            <div className="actions">
              <button className="edit">Edit</button>
              <button className="delete">Delete</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Products;
