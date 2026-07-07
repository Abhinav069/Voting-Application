import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import "../css/DashboardLayout.css";
function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
