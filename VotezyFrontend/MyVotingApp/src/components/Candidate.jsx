import React, { useEffect, useState } from "react";
import "../css/Candidate.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
function Candidate(props) {
  const token = localStorage.getItem("token");
  const [candidate, setCandidate] = useState(props.candidate);
  const [role, setRole] = useState();
  const navigate = useNavigate();

  const getRole = () => {
    const decoded = jwtDecode(token);
    setRole(decoded.role);
  };

  const avatarColors = [
    { bg: "#EEEDFE", color: "#3C3489" },
    { bg: "#FCE8E6", color: "#9E3A2F" },
    { bg: "#FFF3DC", color: "#946B0E" },
    { bg: "#E1F5EE", color: "#0F6E56" },
    { bg: "#E8F0FE", color: "#1A56A8" },
    { bg: "#F3E8FE", color: "#6B2F9E" },
  ];

  const getAvatarColor = (index) => {
    return avatarColors[index % avatarColors.length];
  };

  const { bg, color } = getAvatarColor(candidate.id);
  const castVote = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/voting/castVoteUsingEmail/${candidate.email}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();

      if (response.ok) {
        alert("Vote casted Succesfully");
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

  const handleBlockUnblock = async () => {
    let invalidToken = false;
    let query;
    let blockStatus;
    if (candidate.isBlocked) {
      query = `http://localhost:8081/api/candidate/unblock/${candidate.email}`;
      blockStatus = false;
    } else {
      blockStatus = true;
      query = `http://localhost:8081/api/candidate/block/${candidate.email}`;
    }
    try {
      const response = await fetch(query, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();

      if (response.ok) {
        setCandidate({ ...candidate, isBlocked: blockStatus });
        alert(data.message);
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
    getRole();
  });
  return (
    <div className="candidate-info-container">
      <div className="candidate-name-container common-margins">
        <div
          className="candidate-avatar"
          style={{ background: bg, color: color }}
        >
          <div>
            {candidate.name &&
              candidate.name
                .split(" ")
                .slice(0, 2)
                .map((word) => word[0])
                .join("")
                .toUpperCase()}
          </div>
        </div>
        <div className="candidate-shorthand">
          <div>{candidate.name}</div>
        </div>
      </div>
      <div className="">{candidate.party}</div>
      <div className="slogan common-margins">"{candidate.slogan}"</div>
      <div className="cand-vote-count-style">
        <i className="ti ti-chart-bar" style={{ color: color }}></i> {}
        &nbsp;&nbsp; Vote Count : {candidate.voteCount}
      </div>
      <div className="common-margins">
        {role == "ROLE_ADMIN" ? (
          <button
            className={
              candidate.isBlocked
                ? "btn-unblock-candidate "
                : "btn-block-candidate"
            }
            onClick={handleBlockUnblock}
          >
            {candidate.isBlocked ? "Unblock" : "Block"}
          </button>
        ) : (
          <button className="btnVoteCandidate" onClick={castVote}>
            Vote
          </button>
        )}
      </div>
    </div>
  );
}

export default Candidate;
