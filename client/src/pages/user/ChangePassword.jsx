import API_URL from "../../config/api";
import React, { useState } from "react";
import axios from "axios";
import "./ChangePassword.css";

const ChangePassword = () => {

  const [formData, setFormData] = useState({

    currentPassword: "",
    newPassword: "",
    confirmPassword: "",

  });

  const [showPassword, setShowPassword] = useState(false);

  // ==========================
  // Handle Change
  // ==========================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  // ==========================
  // Submit
  // ==========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const res = await axios.post(

        API_URL + "/api/user/change-password",

        formData,

        {

          headers: {

            Authorization: token,

          },

        }

      );

      alert(res.data.msg);

      if (res.data.success) {

        setFormData({

          currentPassword: "",

          newPassword: "",

          confirmPassword: "",

        });

      }

    }

    catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="change-password-page">

      <div className="change-password-card">

        <h2>Change Password</h2>

        <p>
          Update your account password securely.
        </p>

        <form onSubmit={handleSubmit}>
                      {/* Current Password */}

          <div className="form-group">

            <label>Current Password</label>

            <input
              type={showPassword ? "text" : "password"}
              name="currentPassword"
              placeholder="Enter Current Password"
              value={formData.currentPassword}
              onChange={handleChange}
              required
            />

          </div>

          {/* New Password */}

          <div className="form-group">

            <label>New Password</label>

            <input
              type={showPassword ? "text" : "password"}
              name="newPassword"
              placeholder="Enter New Password"
              value={formData.newPassword}
              onChange={handleChange}
              required
            />

          </div>

          {/* Confirm Password */}

          <div className="form-group">

            <label>Confirm Password</label>

            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

          </div>

          {/* Show Password */}

          <div className="show-password">

            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={() =>
                setShowPassword(!showPassword)
              }
            />

            <label htmlFor="showPassword">
              Show Password
            </label>

          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Change Password
          </button>

        </form>

      </div>

    </div>

  );

};

export default ChangePassword;
