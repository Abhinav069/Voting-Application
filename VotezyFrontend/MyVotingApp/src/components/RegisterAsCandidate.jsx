import React, { useEffect, useState } from "react";
import "../css/RegisterAsCandidate.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
function RegisterAsCandidate() {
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
  const token = localStorage.getItem("token");
  let invalidToken = false;
  const navigate = useNavigate();
  if (!token) {
    navigate("/");
  }

  const handlePartyChange = (e) => {
    if (isCandidate) {
      alert("info cannot be changed user is already registered  candidate ");
      return;
    } else {
      setCandidate({ ...candidate, party: e.target.value });
    }
  };

  const handleSloganChange = (e) => {
    if (isCandidate) {
      alert("info cannot be changed user is already registered candidate ");
      return;
    } else {
      setCandidate({ ...candidate, slogan: e.target.value });
    }
  };

  const registerCandidate = async () => {
    const requestBody = {
      party: candidate.party,
      slogan: candidate.slogan,
    };
    try {
      const response = await fetch(
        "http://localhost:8081/api/candidate/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();
      if (response.ok) {
        alert("candidate succesfully registered");
        setCandidate(data);
        setIsCandidate(true);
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

  const handleRegister = (event) => {
    event.preventDefault();
    if (isCandidate) {
      alert("User already registered");
    } else {
      registerCandidate();
    }
  };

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
      }
      navigate("/");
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
        setCandidate(data);
        setIsCandidate(true);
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
      await checkUserIsCandidate();
    };
    execute();
  }, []);
  return (
    <div className="reg-as-candidate-container">
      <div className="reg-as-candidate-header">
        <p className="head-reg">Register as Candidate</p>

        <p className="description-for-register">
          Fill in your details to participate in the election
        </p>
      </div>
      <div className="reg-form-container ">
        <div className="reg-form-warning reg-form-common-width">
          <i className="ti ti-info-circle"></i> &nbsp;&nbsp; You must be a
          registered voter to become a candidate. Your name and email will be
          auto-filled from your voter profile.
        </div>
        <div className="reg-form-common-width reg-form-diff-color">
          <form>
            <div className="reg-main-form-alignment">
              <div>
                <label htmlFor="reg-cand-name">
                  <i className="ti ti-user reg-form-icon-color"></i> Full Name :{" "}
                </label>{" "}
                <br />
                <input
                  className="reg-inputs read-only-reg"
                  type="text"
                  value={user.name ? `${user.name} (auto-filled)` : ""}
                  id="reg-cand-name"
                />{" "}
                <br />
                <span className="reg-form-custom-msg">
                  Fetched from your voter profile — cannot be changed
                </span>
              </div>
              <div>
                <label htmlFor="reg-cand-email">
                  <i className="ti ti-mail reg-form-icon-color"></i> Email :{" "}
                </label>{" "}
                <br />
                <input
                  className="reg-inputs read-only-reg"
                  type="text"
                  value={user.email ? `${user.email} (auto-filled)   ` : ""}
                  id="reg-cand-email"
                />{" "}
                <br />
                <span className="reg-form-custom-msg">
                  Fetched from your voter profile — cannot be changed
                </span>
              </div>
              <div>
                <label htmlFor="reg-cand-party">
                  <i className="ti ti-flag reg-form-icon-color"></i> Party Name
                  :{" "}
                </label>{" "}
                <br />
                <input
                  className="reg-inputs"
                  type="text"
                  value={candidate.party}
                  placeholder="e.g. Progressive Alliance"
                  id="reg-cand-party"
                  onChange={handlePartyChange}
                />{" "}
                <br />
                <span className="reg-form-custom-msg">
                  Must be unique - no two candidates can share same party
                </span>
              </div>
              <div>
                <label htmlFor="reg-cand-slogan">
                  <i className="ti ti-quote reg-form-icon-color"></i> Your
                  slogan
                </label>{" "}
                <br />
                <input
                  className="reg-inputs"
                  type="text"
                  value={candidate.slogan}
                  placeholder="e.g. Build better tomorrow , together."
                  id="reg-cand-slogan"
                  onChange={handleSloganChange}
                />{" "}
                <br />
                <span className="reg-form-custom-msg">
                  A short catchy line - that represents your vision
                </span>
              </div>
              <div>
                <input
                  type="submit"
                  value={
                    isCandidate ? "Already Registered" : "Register as Candidate"
                  }
                  className="reg-inputs btn-reg-candidate"
                  onClick={handleRegister}
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegisterAsCandidate;
