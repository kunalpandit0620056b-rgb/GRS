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
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
const Sidebar = ({ sidebarOpen }) => {
  const navigate = useNavigate();
const [complainOpen, setComplainOpen] = React.useState(false);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminId");

    alert("Logout Successfully");

    navigate("/admin-login");
  };

  return (
    <div className={`sidebar ${sidebarOpen ? "" : "collapsed"}`}>

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <FaUniversity />
        </div>

        <div>
          <h3>LNM University</h3>
          <p>Admin Panel</p>
        </div>
      </div>

      {/* Main */}
      <div className="menu-title">MAIN</div>

      <ul className="menu">

        <li>
          <NavLink to="/dashboard" className="menu-link">
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>
        </li>

      </ul>

      {/* Management */}
      <div className="menu-title">MANAGEMENT</div>

      <ul className="menu">

        <li>
          <NavLink to="/college-management" className="menu-link">
            <FaSchool />
            <span>College Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/session-management" className="menu-link">
            <FaCalendarAlt />
            <span>Session Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/complain-types" className="menu-link">
            <FaTags />
            <span>Complain Types</span>
          </NavLink>
        </li>

       <li>

  <div
    className="menu-link"
    style={{ cursor: "pointer" }}
    onClick={() => setComplainOpen(!complainOpen)}
  >

    <FaFileAlt />

    <span style={{ flex: 1, marginLeft: "10px" }}>
      Complaints
    </span>

    {
      complainOpen ?
      <FaChevronDown /> :
      <FaChevronRight />
    }

  </div>

  {
    complainOpen && (

      <ul
        style={{
          listStyle: "none",
          paddingLeft: "35px",
          marginTop: "8px",
        }}
      >

        <li style={{ marginBottom: "8px" }}>
          <NavLink to="/complains">
            All Complaints
          </NavLink>
        </li>

        <li style={{ marginBottom: "8px" }}>
          <NavLink to="/pending-complaints">
            Pending Complaints
          </NavLink>
        </li>

        <li style={{ marginBottom: "8px" }}>
          <NavLink to="/not-processed">
            Not Processed
          </NavLink>
        </li>

        <li>
          <NavLink to="/closed-complaints">
            Closed Complaints
          </NavLink>
        </li>

      </ul>

    )
  }

</li>

      </ul>

      {/* Users */}
      <div className="menu-title">USERS</div>

      <ul className="menu">

        <li>
          <NavLink to="/user-management" className="menu-link">
            <FaUsers />
            <span>User Management</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/blocked-users" className="menu-link">
            <FaUserSlash />
            <span>Blocked Users</span>
          </NavLink>
        </li>

      </ul>

      {/* Community */}
      <div className="menu-title">COMMUNITY</div>

      <ul className="menu">

        <li>
          <NavLink to="/discussion-forum" className="menu-link">
            <FaComments />
            <span>Discussion Forum</span>
          </NavLink>
        </li>

      </ul>

      {/* Account */}
      <div className="menu-title">ACCOUNT</div>

      <ul className="menu">

       <li>
  <NavLink to="/change-ad-password" className="menu-link">
    <FaLock />
    <span>Change Password</span>
  </NavLink>
</li>

      </ul>

      {/* Logout */}
      <div className="logout" onClick={handleLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </div>

    </div>
  );
};

export default Sidebar;