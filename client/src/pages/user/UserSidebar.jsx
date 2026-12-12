
import React, { useEffect, useState } from "react";
import "./UserSidebar.css";

import {
  FaUniversity,
  FaTachometerAlt,
  FaPlusCircle,
  FaList,
  FaClock,
  FaCheckCircle,
  FaComments,
  FaUser,
  FaLock,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

import { NavLink, useLocation, useNavigate } from "react-router-dom";

const UserSidebar = ({ sidebarOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const complaintPaths = [
    "/user/my-complaints",
    "/user/pending",
    "/user/closed",
  ];

  const [complaintOpen, setComplaintOpen] = useState(
    complaintPaths.includes(location.pathname)
  );

  useEffect(() => {
    if (complaintPaths.includes(location.pathname)) {
      setComplaintOpen(true);
    }
  }, [location.pathname]);

  const handleNavigation = () => {
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("id");

    onClose();
    navigate("/user-login");
  };

  const linkClass = ({ isActive }) =>
    `user-menu-link ${isActive ? "active" : ""}`;

  return (
    <aside
      className={`user-sidebar ${
        sidebarOpen ? "" : "collapsed"
      }`}
    >

      {/* Logo */}

      <div className="user-sidebar-logo">

        <div className="user-logo-icon">
          <FaUniversity />
        </div>

        <div className="user-logo-text">
          <h3>LNM University</h3>
          <p>Mithila Student Connect</p>
        </div>

        <button
          type="button"
          className="user-sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <FaTimes />
        </button>

      </div>

      {/* Main */}

      <div className="user-menu-title">
        MAIN MENU
      </div>

      <ul className="user-menu">
        <li>
          <NavLink
            to="/user/user-dashboard"
            className={linkClass}
            title="Dashboard"
            onClick={handleNavigation}
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>
        </li>
      </ul>

      {/* Grievance Services */}

      <div className="user-menu-title">
        GRIEVANCE SERVICES
      </div>

      <ul className="user-menu">

        <li>
          <NavLink
            to="/user/add-complaint"
            className={linkClass}
            title="Submit Complaint"
            onClick={handleNavigation}
          >
            <FaPlusCircle />
            <span>Submit Complaint</span>
          </NavLink>
        </li>

        <li>
          <button
            type="button"
            className={`user-menu-link complaint-dropdown ${
              complaintPaths.includes(location.pathname)
                ? "active"
                : ""
            }`}
            onClick={() => {
              if (!sidebarOpen) return;
              setComplaintOpen((prev) => !prev);
            }}
            title="My Complaints"
          >
            <FaList />
            <span>My Complaints</span>

            <div className="dropdown-arrow">
              {complaintOpen ? (
                <FaChevronDown />
              ) : (
                <FaChevronRight />
              )}
            </div>
          </button>

          {complaintOpen && sidebarOpen && (
            <ul className="user-submenu">

              <li>
                <NavLink
                  to="/user/my-complaints"
                  onClick={handleNavigation}
                >
                  <FaList />
                  <span>All Complaints</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/user/pending"
                  onClick={handleNavigation}
                >
                  <FaClock />
                  <span>Pending</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/user/closed"
                  onClick={handleNavigation}
                >
                  <FaCheckCircle />
                  <span>Closed</span>
                </NavLink>
              </li>

            </ul>
          )}
        </li>

      </ul>

      {/* Community */}

      <div className="user-menu-title">
        COMMUNITY
      </div>

      <ul className="user-menu">
        <li>
          <NavLink
            to="/user/discussion"
            className={linkClass}
            title="Discussion Forum"
            onClick={handleNavigation}
          >
            <FaComments />
            <span>Discussion Forum</span>
          </NavLink>
        </li>
      </ul>

      {/* Account Settings */}

      <div className="user-menu-title">
        ACCOUNT SETTINGS
      </div>

      <ul className="user-menu">

        <li>
          <NavLink
            to="/user/profile"
            className={linkClass}
            title="Update Profile"
            onClick={handleNavigation}
          >
            <FaUser />
            <span>My Profile</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/user/change-password"
            className={linkClass}
            title="Change Password"
            onClick={handleNavigation}
          >
            <FaLock />
            <span>Change Password</span>
          </NavLink>
        </li>

      </ul>

      {/* Logout */}

      <button
        type="button"
        className="user-logout"
        onClick={handleLogout}
        title="Logout"
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </button>

      {/* Footer */}

      <div className="user-sidebar-footer">
        <span>LN</span>
        <p>Student Portal</p>
      </div>

    </aside>
  );
};

export default UserSidebar;
