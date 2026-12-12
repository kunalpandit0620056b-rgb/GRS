import React, { useState } from "react";
import axios from "axios";
import "./ChangeAdPassword.css";
import API_URL from "../../config/api";
function ChangePassword() {

  const [formData, setFormData] = useState({

    oldPassword: "",
    newPassword: "",
    confirmPassword: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {

      alert("New Password and Confirm Password do not match");

      return;

    }

    try {

      const adminId = localStorage.getItem("adminId");

      const res = await axios.patch(

       `${API_URL}/api/admin/change-password`,

        {

          adminId,
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,

        }

      );

      alert(res.data.msg);

      if (res.data.success) {

        setFormData({

          oldPassword: "",
          newPassword: "",
          confirmPassword: "",

        });

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="change-password-page">

      <div className="change-password-card">

        <h2>Change Password</h2>

        <form onSubmit={handleSubmit}>
                    <div className="form-group">

            <label>Current Password</label>

            <input
              type="password"
              name="oldPassword"
              placeholder="Enter Current Password"
              value={formData.oldPassword}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>New Password</label>

            <input
              type="password"
              name="newPassword"
              placeholder="Enter New Password"
              value={formData.newPassword}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="change-btn"
          >

            Change Password

          </button>

        </form>

      </div>

    </div>

  );

}

export default ChangePassword;