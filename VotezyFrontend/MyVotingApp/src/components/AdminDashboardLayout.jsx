import React from "react";
import AdminSidebar from "./AdminSidebar";
import { Outlet } from "react-router-dom";
import "../css/DashboardLayout.css";
function AdminDashboardLayout() {
  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminDashboardLayout;
