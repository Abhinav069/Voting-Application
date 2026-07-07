import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ElectionSettings.css";
import { InvalidTokenError } from "jwt-decode";
function ElectionControls() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [electionStatus, setElectionStatus] = useState({
    electionStared: "",
    resultsDeclared: "",
  });
  let sessionExpired = false;
  if (!token) {
    alert("Login first");
    navigate("/");
  }
  const getElectionStatus = async () => {
    let invalidTokenError = false;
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
          invalidTokenError = true;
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
      if (invalidTokenError) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  const handleStartEelction = async () => {
    let invalidTokenError = false;
    if (electionStatus.electionStared) {
      alert("elections are already started");
      return;
    }
    try {
      const response = await fetch(
        "http://localhost:8081/api/election/startElection",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
        }
      );

      const data = await response.json();
      if (response.ok) {
        setElectionStatus({
          ...electionStatus,
          electionStared: true,
        });
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          invalidTokenError = true;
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
      if (invalidTokenError) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  const handleDeclareResults = async () => {
    let invalidTokenError = false;
    if (!electionStatus.electionStared) {
      alert("Start elections first");
      return;
    } else if (electionStatus.resultsDeclared) {
      alert("results already declared");
      return;
    }
    try {
      const response = await fetch(
        "http://localhost:8081/api/election/declare",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
        }
      );

      const data = await response.json();
      if (response.ok) {
        setElectionStatus({
          ...electionStatus,
          resultsDeclared: true,
        });
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          invalidTokenError = true;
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
      if (invalidTokenError) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };
  useEffect(() => {
    getElectionStatus();
  }, []);
  return (
    <div>
      <div className="dashboard-header">
        <div className="dashboard-header-heading">Admin Dashboard</div>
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

      <div className="election-settings-container">
        <div className="common-election-settings">
          <div className="election-start-icon-container">
            <div className="election-start-icon">
              <i className="ti ti-player-play"></i>
            </div>
          </div>
          <div>
            <span>Start Election</span> <br />
            <span>Voting will be open for all voters</span> <br />
            <span>Candidates Registeration will be closed</span> <br />
            <span>Once election starts</span>
          </div>
          <div className="election-start-button-container">
            <div>
              {" "}
              <button
                className="actual-election-start-button seperate-css-on-start"
                onClick={handleStartEelction}
                // disabled={electionStatus.electionStared}
              >
                <i className="ti ti-player-play"></i> &nbsp;&nbsp;{" "}
                {electionStatus.electionStared
                  ? "Election Started"
                  : "Start Election"}
              </button>
            </div>
          </div>
        </div>
        <div className="common-election-settings">
          <div className="election-start-icon-container">
            <div className="election-start-icon">
              <i className="ti ti-trophy"></i>
            </div>
          </div>
          <div>
            <span>Declare Results</span> <br />
            <span>Make Elections Results Visible</span> <br />
            <span>To all Voters Before Declaring results</span> <br />
            <span> election should be started</span>
          </div>
          <div className="election-start-button-container">
            <div>
              {" "}
              <button
                className="actual-election-start-button seperate-css-on-declare"
                onClick={handleDeclareResults}
                // disabled={
                //   !electionStatus.electionStared &&
                //   electionStatus.resultsDeclared
                // }
              >
                <i className="ti ti-trophy"></i> &nbsp;&nbsp;
                {electionStatus.resultsDeclared
                  ? "Results already declared"
                  : "Declare Results"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElectionControls;
