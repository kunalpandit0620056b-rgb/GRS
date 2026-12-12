import React, { useEffect, useState } from "react";
import "../admin/Navbar.css";
import {
  FaBars,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const adminName = localStorage.getItem("adminName") || "Admin";

  return (
    <div className="top-navbar">

      {/* Left Side */}
      <div className="nav-left">

    <button
    className="menu-btn"
    onClick={toggleSidebar}
>
    <FaBars />
</button>

        <h3>Admin Dashboard</h3>

      </div>

      {/* Right Side */}
      <div className="nav-right">

        {/* Notification */}
        <div className="notification">
          <FaBell className="bell-icon" />
        </div>

        {/* Date & Time */}
        <div className="date-time">
          <h5>{currentTime.toLocaleTimeString()}</h5>
          <p>{currentTime.toDateString()}</p>
        </div>

        {/* Admin Profile */}
        <div className="admin-profile">

          <FaUserCircle className="profile-icon" />

          <div className="admin-info">
            <h5>{adminName}</h5>
            <p>Administrator</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;