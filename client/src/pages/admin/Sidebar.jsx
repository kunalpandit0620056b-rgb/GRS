
import React from "react";
import "./Sidebar.css";

import {
  FaUniversity,
  FaTachometerAlt,
  FaSchool,
  FaCalendarAlt,
  FaTags,
  FaFileAlt,
  FaUsers,
  FaUserSlash,
  FaComments,
  FaLock,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = ({ sidebarOpen, onClose }) => {
  const navigate = useNavigate();

  const [complainOpen, setComplainOpen] = React.useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminId");

    alert("Logout Successfully");

    navigate("/admin-login");
  };

  const handleNavigation = () => {
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <div
      className={`sidebar ${
        sidebarOpen ? "sidebar-open" : "collapsed"
      }`}
    >

      {/* Logo */}
      <div className="sidebar-logo">

        <div className="logo-icon">
          <FaUniversity />
        </div>

        <div>
          <h3>LNM University</h3>
          <p>Admin Panel</p>
        </div>

        <button
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <FaTimes />
        </button>

      </div>

      {/* Main */}
      <div className="menu-title">MAIN</div>

      <ul className="menu">
        <li>
          <NavLink
            to="/dashboard"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>
        </li>
      </ul>

      {/* Management */}
      <div className="menu-title">MANAGEMENT</div>

      <ul className="menu">

        <li>
          <NavLink
            to="/college-management"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaSchool />
            <span>College Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/session-management"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaCalendarAlt />
            <span>Session Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/complain-types"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaTags />
            <span>Complain Types</span>
          </NavLink>
        </li>

        <li>

          <div
            className="menu-link complaint-toggle"
            onClick={() => setComplainOpen(!complainOpen)}
          >
            <FaFileAlt />

            <span>Complaints</span>

            {complainOpen ? (
              <FaChevronDown />
            ) : (
              <FaChevronRight />
            )}
          </div>

          {complainOpen && (
            <ul className="complaint-submenu">

              <li>
                <NavLink
                  to="/complains"
                  onClick={handleNavigation}
                >
                  All Complaints
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/pending-complaints"
                  onClick={handleNavigation}
                >
                  Pending Complaints
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/not-processed"
                  onClick={handleNavigation}
                >
                  Not Processed
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/closed-complaints"
                  onClick={handleNavigation}
                >
                  Closed Complaints
                </NavLink>
              </li>

            </ul>
          )}

        </li>

      </ul>

      {/* Users */}
      <div className="menu-title">USERS</div>

      <ul className="menu">

        <li>
          <NavLink
            to="/user-management"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaUsers />
            <span>User Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/blocked-users"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaUserSlash />
            <span>Blocked Users</span>
          </NavLink>
        </li>

      </ul>

      {/* Community */}
      <div className="menu-title">COMMUNITY</div>

      <ul className="menu">
        <li>
          <NavLink
            to="/discussion-forum"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaComments />
            <span>Discussion Forum</span>
          </NavLink>
        </li>
      </ul>

      {/* Account */}
      <div className="menu-title">ACCOUNT</div>

      <ul className="menu">
        <li>
          <NavLink
            to="/change-ad-password"
            className="menu-link"
            onClick={handleNavigation}
          >
            <FaLock />
            <span>Change Password</span>
          </NavLink>
        </li>
      </ul>

      {/* Logout */}
      <div
        className="logout"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </div>

    </div>
  );
};

export default Sidebar;
