import React from "react";
import { Link } from "react-router-dom";
import "../../sass/Components/Admin_Home.scss";

const Admin_Home = () => {
  return (
    <div className="admin">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          ⚡
          <div>
            <h2>PowerGrid</h2>
            <span>Admin Panel</span>
          </div>
        </div>

        <ul className="menu">
          <li className="active">
            <Link to="/admin">🏠 Dashboard</Link>
          </li>

          <li>
            <Link to="/admin/products">📦 Products</Link>
          </li>

          <li>
            <Link to="/admin/orders">🛒 Orders</Link>
          </li>

          <li>
            <Link to="/admin/inventory">📊 Inventory</Link>
          </li>

          <li>
            <Link to="/admin/analytics">📈 Analytics</Link>
          </li>

          <li>
            <Link to="/admin/settings">⚙ Settings</Link>
          </li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Admin</p>
          </div>
          <div className="top-icons">
            🔔 ⚙
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="card">
            <h4>Total Sales</h4>
            <h2>$45,230</h2>
            <span className="green">↑ 12% from last month</span>
          </div>

          <div className="card">
            <h4>Total Orders</h4>
            <h2>342</h2>
            <span className="green">↑ 8% from last month</span>
          </div>

          <div className="card">
            <h4>Products</h4>
            <h2>156</h2>
            <span className="orange">12 low stock items</span>
          </div>

          <div className="card">
            <h4>Active Users</h4>
            <h2>1,247</h2>
            <span className="green">↑ 23% from last month</span>
          </div>
        </div>

        {/* CHART + TOP PRODUCTS */}
        <div className="grid-2">
          <div className="panel">
            <h3>Sales Trend</h3>
            <div className="chart-placeholder">
              Mon Tue Wed Thu Fri Sat
            </div>
          </div>

          <div className="panel">
            <h3>Top Products</h3>
            <ul className="top-products">
              <li>
                <span>Copper Wire 10AWG</span>
                <b>245 sold</b>
              </li>
              <li>
                <span>Circuit Breaker 200A</span>
                <b>189 sold</b>
              </li>
              <li>
                <span>GFCI Outlet Kit</span>
                <b>156 sold</b>
              </li>
              <li>
                <span>Smart Dimmer Switch</span>
                <b>132 sold</b>
              </li>
            </ul>
          </div>
        </div>

        {/* RECENT ORDERS */}
        <div className="panel">
          <h3>Recent Orders</h3>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#ORD-2024-001</td>
                <td>John Smith</td>
                <td>$1,250.00</td>
                <td>
                  <span className="status delivered">Delivered</span>
                </td>
                <td>Dec 15, 2024</td>
              </tr>
              <tr>
                <td>#ORD-2024-002</td>
                <td>Maria Cruz</td>
                <td>$890.00</td>
                <td>
                  <span className="status pending">Pending</span>
                </td>
                <td>Dec 14, 2024</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Admin_Home;
