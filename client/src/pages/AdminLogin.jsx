import React, { useState } from "react";
import "../pages/AdminLogin.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config/api";

import {
  FaShieldAlt,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
} from "react-icons/fa";

function AdminLogin() {

  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Input Change
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (data.email.trim() === "" || data.password.trim() === "") {
      alert("Please fill all fields!");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/api/admin/login`,
        data
      );

      console.log(res.data);

      if (res.data.msg === "success") {

        alert("✅ Login Successful");

        // Save in Local Storage
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("adminId", res.data.adminId);
        localStorage.setItem("adminName", res.data.name);
        console.log("Token :", res.data.token);
        console.log("Admin Id :", res.data.adminId);

        // Redirect Dashboard
        navigate("/dashboard");

      } else {

        alert(res.data.msg);

      }

    } catch (err) {

      console.log(err);
      alert("Server Error");

    }
  };

  return (
    <div className="admin-bg d-flex justify-content-center align-items-center">

      <div className="admin-card">

        {/* Header */}
        <div className="admin-header text-center">

          <div className="shield-icon">
            <FaShieldAlt />
          </div>

          <h2>Admin Portal</h2>
          <p>LNMU Grievance Redressal System</p>

        </div>

        {/* Body */}
        <div className="admin-body">

          <form onSubmit={handleLogin}>

            <div className="text-center mb-4">
              <span className="badge rounded-pill bg-light text-primary px-4 py-2">
                🔒 RESTRICTED ACCESS
              </span>
            </div>

            {/* Email */}

            <div className="mb-3">

              <label className="form-label">
                Admin Email
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="admin@gmail.com"
                value={data.email}
                onChange={handleChange}
                required
              />

            </div>

            {/* Password */}

            <div className="mb-4">

              <label className="form-label">
                Password
              </label>

              <div className="input-group">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Enter Password"
                  value={data.password}
                  onChange={handleChange}
                  required
                />

                <span
                  className="input-group-text"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

              </div>

            </div>

            <button
              type="submit"
              className="btn admin-btn w-100"
            >
              <FaSignInAlt className="me-2" />
              Sign In as Admin
            </button>

          </form>

          <div className="text-center mt-4">

            <a href="#" className="text-decoration-none me-3">
              Forgot Password?
            </a>

            <Link to="/" className="text-decoration-none">
              ← Back to Home
            </Link>

          </div>

          <p className="text-center small mt-5 text-secondary">
            © 2024 LNMU University
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;