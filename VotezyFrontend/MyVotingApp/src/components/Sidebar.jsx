import React, { useEffect, useState } from "react";
import "../css/Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
function Sidebar() {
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
            to="/dashboard"
          >
            <i className="ti ti-layout-dashboard"></i>
            {}&nbsp;&nbsp;&nbsp; Dashboard
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/profile"
          >
            <i className="ti ti-user"></i>
            {}&nbsp;&nbsp;&nbsp; My profile
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/candidates"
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
            to="/registerCandidate"
          >
            <i className="ti ti-writing"></i>
            {}&nbsp;&nbsp;&nbsp; Register Candidate
          </NavLink>
        </div>
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            to="/result"
          >
            <i className="ti ti-chart-bar"></i>
            {}&nbsp;&nbsp;&nbsp; Result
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

export default Sidebar;
