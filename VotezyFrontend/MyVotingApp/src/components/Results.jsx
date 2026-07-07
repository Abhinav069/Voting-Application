import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Results.css";
function Results() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let sessionExpired = false;
  const [electionStatus, setElectionStatus] = useState({
    electionStared: "",
    resultsDeclared: "",
  });
  const [totalVotesCast, setTotalVotesCast] = useState(400);
  const [winners, setWinners] = useState([
    // { name: "Priya Sharma", party: "National Front", voteCount: 142 }, sample data to test the ui
    // { name: "Rahul Kumar", party: "Progressive Party", voteCount: 142 },
    // { name: "Arjun Mehta", party: "Citizens Alliance", voteCount: 142 },
  ]);
  const [candidateList, setCandidateList] = useState([
    // {
    //   name: "Priya Sharma",
    //   party: "National Front", sample data to test the application
    //   voteCount: 142,
    //   ranking: 1,
    // },
    // {
    //   name: "Rahul Kumar",
    //   party: "Progressive Party",
    //   voteCount: 142,
    //   ranking: 1,
    // },
    // {
    //   name: "Arjun Mehta",
    //   party: "Citizens Alliance",
    //   voteCount: 98,
    //   ranking: 2,
    // },
    // { name: "Sneha Nair", party: "Unity Coalition", voteCount: 98, ranking: 2 },
    // {
    //   name: "Vikram Thakur",
    //   party: "People's Party",
    //   voteCount: 57,
    //   ranking: 3,
    // },
  ]);
  const [highestVotes, setHighestVotes] = useState(142);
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
          sessionExpired = true;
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

  const getCandidateList = async () => {
    if (!electionStatus.resultsDeclared) {
      alert("Election results not declared yet");
      return;
    }
    let invalidTokenError = false;
    try {
      const response = await fetch(
        "http://localhost:8081/api/election/topCandidates",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setCandidateList(data);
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

  const getWinners = async () => {
    if (!electionStatus.resultsDeclared) {
      alert("Election results not declared yet");
      return;
    }
    let invalidTokenError = false;
    try {
      const response = await fetch(
        "http://localhost:8081/api/election/getResult",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setWinners(data);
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
    const loadData = async () => {
      await getElectionStatus();
      if (!sessionExpired) {
        await getWinners();
        getCandidateList();
        // setHighestVotes(winner[0].voteCount);
      }
    };

    loadData();
  }, []);

  const getTotalVotesCast = async () => {
    if (!electionStatus.resultsDeclared) {
      alert("Election results not declared yet");
      return;
    }
    let invalidTokenError = false;
    try {
      const response = await fetch(
        "http://localhost:8081/api/voting/voteCount",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setTotalVotesCast(data.voteCount);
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

  return (
    <div>
      {" "}
      <div className="dashboard-header">
        <div className="dashboard-header-heading"> Election Results</div>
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
      <div className="winners-container">
        {winners.map((winner, index) => {
          const { bg, color } = getAvatarColor(index);
          return (
            <div className="winner" style={{ background: color }}>
              <div className="winner-left-side">
                <div
                  className="winner-logo-container"
                  style={{ background: bg, color: color }}
                >
                  <div className="winner-logo">
                    {winner.name &&
                      winner.name
                        .split(" ")
                        .slice(0, 2)
                        .map((word) => word[0])
                        .join("")
                        .toUpperCase()}
                  </div>
                </div>
                <div className="winner-info">
                  <div className="winner-title">Winner</div>
                  <div className="winner-name">{winner.name}</div>
                  <div className="winner-party">{winner.party}</div>
                </div>
              </div>
              <div className="winner-vote-count-info">
                <div className="winner-vote-count-number">
                  {winner.voteCount}
                </div>
                <div>total votes</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="candidate-ranking-list-container">
        {candidateList.map((candidate, index) => {
          const { bg, color } = getAvatarColor(index);
          return (
            <div className="candidate-block">
              <div>#{candidate.ranking}</div>
              <div
                className="candidate-ranking-logo"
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
              <div className="candidate-ranking-info">
                <div className="candidate-ranking-name">{candidate.name}</div>
                <div className="candidate-ranking-party">{candidate.party}</div>
              </div>
              <div className="candidate-ranking-bar" style={{ background: bg }}>
                <div
                  style={{
                    width: `${
                      (candidate.voteCount / highestVotes).toFixed(2) * 100
                    }%`,
                    background: color,
                  }}
                  className="candidate-ranking-pill"
                >
                  {" "}
                </div>
              </div>
              <div className="candidate-ranking-votes">
                {candidate.voteCount} Votes
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Results;
