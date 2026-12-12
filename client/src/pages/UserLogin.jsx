
import React, { useState } from "react";
import "../pages/admin/userLogin.css";
import image from "../assets/image.png";
import axios from "axios";
import API_URL from "../config/api";

import {
  FaUniversity,
  FaFileAlt,
  FaClock,
  FaShieldAlt,
  FaComments,
  FaSignInAlt,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!formData.password) {
      alert("Please enter your password.");
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/api/user/login`,
        formData
      );

      console.log("Login Response =>", res.data);

      if (res.data.success) {
        // =========================
        // SAVE USER INFORMATION
        // =========================

        localStorage.setItem(
          "token",
          res.data.token
        );

        // IMPORTANT:
        // User login => role should be "user"
        localStorage.setItem(
          "role",
          "user"
        );

        localStorage.setItem(
          "name",
          res.data.user.fullName
        );

        localStorage.setItem(
          "id",
          res.data.user._id
        );

        alert(
          res.data.msg || "Login Successful"
        );

        // =========================
        // REDIRECT USER DASHBOARD
        // =========================

        navigate("/user/user-dashboard");
      } else {
        alert(
          res.data.msg || "Invalid email or password."
        );
      }
    } catch (err) {
      console.log("Login Error =>", err);

      if (err.response) {
        alert(
          err.response.data?.msg ||
          err.response.data?.message ||
          "Invalid email or password."
        );
      } else {
        alert(
          "Server not responding. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      {/* =========================
          LEFT SECTION
      ========================= */}

      <div className="login-left">

        <div className="login-left-content">

          <div className="login-icon">
            <FaUniversity />
          </div>

          <h1>
            Lalit Narayan Mithila University
          </h1>

          <p>
            Grievance Redressal System —
            Submit, track and resolve your
            complaints easily.
          </p>

          <div className="feature-list">

            <div className="feature-item">

              <div className="feature-icon">
                <FaFileAlt />
              </div>

              <span>
                Submit complaints online instantly
              </span>

            </div>

            <div className="feature-item">

              <div className="feature-icon">
                <FaClock />
              </div>

              <span>
                Track complaint status in real time
              </span>

            </div>

            <div className="feature-item">

              <div className="feature-icon">
                <FaShieldAlt />
              </div>

              <span>
                Secure & Confidential Complaint System
              </span>

            </div>

            <div className="feature-item">

              <div className="feature-icon">
                <FaComments />
              </div>

              <span>
                Discuss issues in Discussion Forum
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          RIGHT SECTION
      ========================= */}

      <div className="login-right">

        <div className="login-card">

          <img
            src={image}
            alt="logo"
            className="logo"
          />

          <h1>
            Welcome Back 👋
          </h1>

          <p>
            Login to your student account
            and continue using GRS.
          </p>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="input-box">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="input-box">

              <label>
                Password
              </label>

              <div className="password-input">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <span
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </span>

              </div>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >

              <FaSignInAlt />

              &nbsp;

              {loading
                ? "Logging in..."
                : "Login"}

            </button>

          </form>

          {/* FOOTER */}

          <div className="login-footer">

            <p>
              Don't have an account?
            </p>

            <Link
              to="/user-register"
              className="register-link"
            >
              Create Account
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UserLogin;
