import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../css/Sidebar.css";
function AdminSidebar() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const handleLogout = () => {
    const reply = confirm("are you sure you want to logout ");
    if (reply) {
      localStorage.removeItem("token");
      navigate("/");
    }
  };
  const validateUser = async () => {
    const token = localStorage.getItem("token");
    let validationError = false;
    if (token == null) {
      alert("Please login first");
      navigate("/");
      return;
    }
    try {
      const response = await fetch("http://localhost:8081/api/users/me", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUsername(data.name);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          validationError = true;
          throw new Error(data.error);
        } else {
          // format 3 — validation errors { email: "Invalid email", password: "..." }
          const validationErrors = Object.entries(data)
            .map(([field, message]) => `• ${field}: ${message}`)
            .join("\n");
          throw new Error(validationErrors);
        }
      }
    } catch (error) {
      alert(error.message);
      if (validationError) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };
  useEffect(() => {
    validateUser();
  }, []);
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>
          Vote<span className="zy">zy</span>
        </h2>
      </div>
      <div className="mainMenu">
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/admin/dashboard"
          >
            <i className="ti ti-layout-dashboard"></i>
            {}&nbsp;&nbsp;&nbsp; Dashboard &nbsp;&nbsp;
            <span className="admin-design">Admin</span>
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/admin/voters"
          >
            <i className="ti ti-users-group"></i>
            {}&nbsp;&nbsp;&nbsp; Voters
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/admin/candidates"
          >
            <i className="ti ti-users"></i>
            {}&nbsp;&nbsp;&nbsp; Candidates
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/admin/election-controls"
          >
            <i className="ti ti-settings"></i>
            {}&nbsp;&nbsp;&nbsp; Election Controls
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/admin/election-results"
          >
            <i className="ti ti-chart-bar"></i>
            {}&nbsp;&nbsp;&nbsp; Results
          </NavLink>
        </div>
      </div>
      <div className="sidebar-footer">
        <div>{username}</div>
        <div>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;
