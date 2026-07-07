import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import Login from "./components/Login";
import PageNotFound from "./components/PageNotFound";
import Home from "./components/Home";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import DashboardLayout from "./components/DashboardLayout";
import Results from "./components/Results";
import RegisterAsCandidate from "./components/RegisterAsCandidate";
import Candidates from "./components/Candidates";
import MyProfile from "./components/MyProfile";
import AdminDashboardLayout from "./components/AdminDashboardLayout";
import AdminDashboard from "./components/AdminDashboard";
import AdminVoters from "./components/AdminVoters";
import AdminCandidates from "./components/AdminCandidates";
import ElectionControls from "./components/ElectionControls";
import ElectionResultsAdmin from "./components/ElectionResultsAdmin";
function App() {
  const location = useLocation();
  const authName = ["/", "/login", "/register"];
  let showBackground = authName.includes(location.pathname)
    ? "show"
    : "make-offwhite";
  return (
    <div className={showBackground}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />

        <Route path="*" element={<PageNotFound />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/result" element={<Results />} />
          <Route path="/registerCandidate" element={<RegisterAsCandidate />} />
        </Route>
        <Route element={<AdminDashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/voters" element={<AdminVoters />} />
          <Route path="/admin/candidates" element={<AdminCandidates />} />
          <Route
            path="/admin/election-controls"
            element={<ElectionControls />}
          />
          <Route
            path="/admin/election-results"
            element={<ElectionResultsAdmin />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
