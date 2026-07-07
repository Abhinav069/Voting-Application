import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../css/Dashboard.css";
function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [voterCount, setVoterCount] = useState();
  const [candidateCount, setCandidateCount] = useState();
  const [hasVoted, setHasVoted] = useState();
  const [electionStatus, setElectionStatus] = useState({
    electionStared: "",
    resultsDeclared: "",
  });
  let sessionExpired = false;
  if (!token) {
    alert("Login first");
    navigate("/");
  }
  const getVoterCount = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        "http://localhost:8081/api/users/voterCount",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setVoterCount(data.voterCount);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          invalidToken = true;
          sessionExpired = true;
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
  const getCandidateCount = async () => {
    try {
      const response = await fetch(
        "http://localhost:8081/api/candidate/candidateCount",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setCandidateCount(data.candidateCount);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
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
    }
  };

  const getMyProfile = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/users/me", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setHasVoted(data.hasVoted);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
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
    }
  };
  const getElectionStatus = async () => {
    try {
      const response = await fetch(
        "http://localhost:8081/api/election/status",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setElectionStatus({
          electionStared: data.electionStared,
          resultsDeclared: data.resultsDeclared,
        });
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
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
    }
  };
  useEffect(() => {
    const loadData = async () => {
      await getVoterCount();
      if (!sessionExpired) {
        getCandidateCount();
        getMyProfile();
        getElectionStatus();
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <div className="dashboard-header">
        <div className="dashboard-header-heading"> Dashboard</div>
        <div className="dashboard-header-election-status">
          {electionStatus.electionStared ? (
            electionStatus.resultsDeclared ? (
              <div className="dashboard-election-pill-declard">
                • Election Results are out Check now{" "}
              </div>
            ) : (
              <div className="dashboard-election-pill-live">
                • Election is live{" "}
              </div>
            )
          ) : (
            <div className="dashboard-election-pill-notlive">
              • Election not started yet{" "}
            </div>
          )}
        </div>
      </div>
      <div className="dashboard-container">
        <div className="candidate-count dashboard-items">
          <span className="supress-the-color">Total Candidates </span> <br />
          <span className="highlight-the-count">{candidateCount}</span> <br />
          <span className="supress-the-color">Registered this election </span>
        </div>
        <div className="voter-count dashboard-items">
          <span className="supress-the-color">Total Voters</span> <br />
          <span className="highlight-the-count"> {voterCount} </span> <br />
          <span className="supress-the-color">Registered voters</span>
        </div>
        <div className=" dashboard-items">
          <span className="supress-the-color">Your vote </span> <br />
          <span className="highlight-the-count">
            {hasVoted ? "Already Voted" : "Not cast yet"}
          </span>{" "}
          <br />
          <span className="supress-the-color">
            {hasVoted ? "Thanks for voting" : "Vote now"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
