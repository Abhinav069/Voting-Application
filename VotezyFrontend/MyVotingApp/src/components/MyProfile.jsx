import React, { useEffect, useState } from "react";
import "../css/MyProfile.css";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
function MyProfile() {
  const [user, setUser] = useState({
    id: "",
    email: "",
    hasVoted: "",
    isBlocked: "",
  });
  const [isCandidate, setIsCandidate] = useState();
  const [candidate, setCandidate] = useState({
    id: "",
    email: "",
    name: "",
    party: "",
    isBlocked: "",
    slogan: "",
    voteCount: "",
  });
  let sessionExpired = false;
  const token = localStorage.getItem("token");
  let invalidToken = false;
  const navigate = useNavigate();
  if (!token) {
    navigate("/");
  }
  const getUserInfo = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/users/me", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setUser(data);
        console.log(data);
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

  const checkUserIsCandidate = async () => {
    const decoded = jwtDecode(token);
    const email = decoded.sub;
    try {
      const response = await fetch(
        `http://localhost:8081/api/candidate/email/${email}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (response.status == 302) {
        setIsCandidate(true);
        setCandidate(data);
      } else {
        setIsCandidate(false);
        throw new Error("Voter is not registered as candidate");
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  useEffect(() => {
    const execute = async () => {
      await getUserInfo();
      if (!sessionExpired) {
        await checkUserIsCandidate();
      }
    };
    execute();
  }, []);
  return (
    <div className="profile-content">
      <div className="name-logo">
        {user.name &&
          user.name
            .split(" ")
            .slice(0, 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()}
      </div>
      <div className="name-profile">{user.name}</div>
      <div className="role-profile">{isCandidate ? "Candidate" : "Voter"}</div>
      <br />
      <br />
      <div className="info-container">
        <div className="info-text">
          <i className="ti ti-mail"></i> {}&nbsp;&nbsp;
          <span className="highlight-text">Email</span> <br />
          {user.email}
        </div>
        <hr />
        <div className="info-text">
          <i className="ti ti-id"></i> {}&nbsp;&nbsp;
          <span className="highlight-text">Voter ID</span> <br />#{user.id}
        </div>
        <hr />
        <div className="info-text">
          <i className="ti ti-flag"></i> {}&nbsp;&nbsp;
          <span className="highlight-text">Registered as candidate</span> <br />
          {isCandidate ? "Yes" : "No"}
        </div>

        {isCandidate ? (
          <>
            <hr />{" "}
            <div className="info-text">
              <i className="ti ti-id"></i> {}&nbsp;&nbsp;
              <span className="highlight-text">Candidate ID</span> <br />#
              {candidate.id}
            </div>
            <hr />{" "}
            <div className="info-text">
              <i className="ti ti-podium"></i> {}&nbsp;&nbsp;
              <span className="highlight-text"> Party</span> <br />
              {candidate.party}
            </div>
            <hr />{" "}
            <div className="info-text">
              <i className="ti ti-speakerphone"></i> {}&nbsp;&nbsp;
              <span className="highlight-text"> Slogan</span> <br />
              {candidate.slogan}
            </div>
            <hr />{" "}
            <div className="info-text">
              <i className="ti ti-chart-bar"></i> {}&nbsp;&nbsp;
              <span className="highlight-text">Vote Count</span> <br />
              {candidate.voteCount}
            </div>
          </>
        ) : (
          ""
        )}
      </div>
      <div className="voting-status">
        <i className="ti ti-circle-check"></i> {}&nbsp;&nbsp;
        <span className="text-green">
          {user.hasVoted
            ? "You have already voted patiently wait for results"
            : "You have not voted yet"}
        </span>
      </div>
    </div>
  );
}

export default MyProfile;
