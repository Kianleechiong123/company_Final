import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../sass/Components/LoginAdmin.scss";

const LoginAdmin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/api/admin/login", {
        email,
        password,
      });

      if (res.data.message === "Login successful") {
        navigate("/admin-home");
      }
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-admin">
      {/* LEFT PANEL */}
      <div className="left-panel">
        <div className="brand">
          <div className="logo">⚡</div>
          <h1>PowerGrid</h1>
          <p>Admin Control Center</p>
        </div>

        <div className="features">
          <div className="feature">
            <div className="icon purple">✔</div>
            <div>
              <h4>Secure Authentication</h4>
              <p>Enterprise-grade security with two-factor authentication</p>
            </div>
          </div>

          <div className="feature">
            <div className="icon pink">⚡</div>
            <div>
              <h4>Real-time Analytics</h4>
              <p>Monitor sales, orders, and inventory in real-time</p>
            </div>
          </div>

          <div className="feature">
            <div className="icon blue">⚙</div>
            <div>
              <h4>Full Control</h4>
              <p>Manage all aspects of your business operations</p>
            </div>
          </div>
        </div>

        <div className="stats">
          <div className="stat-box">
            <h3>10K+</h3>
            <span>Active Admins</span>
          </div>
          <div className="stat-box">
            <h3>99.9%</h3>
            <span>Uptime</span>
          </div>
          <div className="stat-box">
            <h3>24/7</h3>
            <span>Support</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <div className="login-card">
          <h2>Admin Login</h2>
          <p>Access your PowerGrid dashboard</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="admin@powergrid.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="options">
              <div>
                <input type="checkbox" /> Remember me
              </div>
              <span className="forgot">Forgot password?</span>
            </div>

            <button type="submit" className="login-btn">
              Sign In to Dashboard →
            </button>
          </form>

          <div className="demo-box">
            <strong>Demo Credentials:</strong>
            <p>admin@powergrid.com</p>
            <p>Admin123</p>
          </div>

          <div className="ssl">
            🔒 SSL Encrypted • Secure Connection
          </div>
        </div>

        <div className="contact">
          Don’t have admin access? <span>Contact support</span>
        </div>
      </div>
    </div>
  );
};

export default LoginAdmin;
