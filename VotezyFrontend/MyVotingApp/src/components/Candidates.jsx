import React, { useEffect, useState } from "react";
import Candidate from "./Candidate";
import "../css/Candidates.css";
import { useNavigate } from "react-router-dom";
function Candidates() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [candidates, setCandidates] = useState([]);
  if (!token) {
    alert("login first");
    navigate("/");
    return;
  }

  const getCandidates = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        "http://localhost:8081/api/candidate/findAll",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        // console.log(data);
        setCandidates(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          invalidToken = true;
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
      if (invalidToken) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  useEffect(() => {
    getCandidates();
  }, []);
  return (
    <div className="adminvoter-container">
      <div className="adminvoter-header">
        <div className="adminvoter-heading">Candidates</div>
        <div className="adminvoter-searchbox-container">
          <div className="search-box">
            <i className="ti ti-search"></i>
            <input type="text" placeholder="Search by name or email" />
          </div>
        </div>
      </div>
      <div className="candidates-container">
        {candidates.map((candidate) => (
          <Candidate candidate={candidate} key={candidate.id} />
        ))}
      </div>
    </div>
  );
}

export default Candidates;
