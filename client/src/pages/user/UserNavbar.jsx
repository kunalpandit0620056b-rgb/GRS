
import React, { useEffect, useState } from "react";
import { FaBars, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./UserNavbar.css";

function UserNavbar({ sidebarOpen, setSidebarOpen }) {
  const [time, setTime] = useState(new Date());
  const navigate = useNavigate();

  const studentName = localStorage.getItem("name") || "Student";

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hour = time.getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header
      className={`user-navbar ${
        sidebarOpen ? "navbar-sidebar-open" : "navbar-sidebar-closed"
      }`}
    >
      <div className="navbar-left">

        <button
          type="button"
          className="menu-btn"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label="Toggle sidebar"
          aria-expanded={sidebarOpen}
        >
          <FaBars />
        </button>

        <div className="navbar-greeting">
          <h2>
            {greeting}, {studentName.split(" ")[0]}!
          </h2>
          <p>Welcome to your student portal</p>
        </div>

      </div>

      <div className="navbar-right">

        <div className="navbar-date-time">
          <FaCalendarAlt />

          <div>
            <span>
              {time.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>

            <strong>
              {time.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              })}
            </strong>
          </div>
        </div>

        <button
          type="button"
          className="navbar-profile"
          onClick={() => navigate("/user/profile")}
        >
          <span className="navbar-profile-icon">
            <FaUserCircle />
          </span>

          <span className="navbar-profile-info">
            <strong>{studentName}</strong>
            <small>Student Account</small>
          </span>
        </button>

      </div>
    </header>
  );
}

export default UserNavbar;
