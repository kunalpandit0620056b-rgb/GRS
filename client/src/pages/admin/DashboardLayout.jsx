import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./Dashboard.css";

const DashboardLayout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard">

      <Sidebar sidebarOpen={sidebarOpen} />

      <div className={`main-content ${sidebarOpen ? "" : "expanded"}`}>

        <Navbar
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;