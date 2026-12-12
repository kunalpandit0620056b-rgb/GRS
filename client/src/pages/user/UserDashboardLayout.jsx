import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import UserSidebar from "./UserSidebar";
import UserNavbar from "./UserNavbar";
import "./UserDashboardLayout.css";

function UserDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <UserSidebar sidebarOpen={sidebarOpen} />

      {/* Main Content */}
      <div
        className={`main-content ${
          sidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >

        {/* Navbar */}
        <UserNavbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Page */}
        <div className="page-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default UserDashboardLayout;