import ReactDOM from "react-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./LandingP";
import LoginAdmin from "./LoginAdmin";
import Admin_Home from "./Admin_Home";
import Products from "./Products";

export default function Routers() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login-admin" element={<LoginAdmin />} />
        <Route path="/admin-home" element={<Admin_Home />} />
        <Route path="/admin/products" element={<Products />} />
      </Routes>
    </Router>
  );
}

if (document.getElementById("root")) {
  ReactDOM.render(<Routers />, document.getElementById("root"));
}
