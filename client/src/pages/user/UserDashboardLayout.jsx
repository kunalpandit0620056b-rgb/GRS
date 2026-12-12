
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import UserSidebar from "./UserSidebar";
import UserNavbar from "./UserNavbar";
import "./UserDashboardLayout.css";

function UserDashboardLayout() {
  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 768
  );

  const [sidebarOpen, setSidebarOpen] = useState(
    window.innerWidth > 768
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;

      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="dashboard">

      <UserSidebar
        sidebarOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      {isMobile && sidebarOpen && (
        <button
          type="button"
          className="user-sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close sidebar"
        />
      )}

      <div
        className={`main-content ${
          sidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >

        <UserNavbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="page-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default UserDashboardLayout;
