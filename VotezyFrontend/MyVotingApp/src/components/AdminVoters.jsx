import React, { useEffect, useState } from "react";
import "../css/Voters.css";
import { useNavigate } from "react-router-dom";
function AdminVoters() {
  const navigate = useNavigate();
  const [isSelected, setIsSelected] = useState(1);
  const [voters, setVoters] = useState([]);
  const [pageNumber, setPageNumber] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const token = localStorage.getItem("token");
  let sessionExpired = false;
  const [voterCount, setVoterCount] = useState(0);
  const [alreadyVoted, setAlreadyVoted] = useState(0);
  const [notvoted, setNotVoted] = useState(0);
  const [areBlocked, setAreBlocked] = useState(0);
  if (!token) {
    alert("Login first");
    navigate("/");
  }

  const getVoters = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/allVoters/0/4`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setVoters(data.content);
        setTotalPages(data.totalPages);
        setPageNumber(0);
        console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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
  const getBlockedVoters = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/blockedVoters/0/4`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setPageNumber(0);
        setVoters(data.content);
        setTotalPages(data.totalPages);

        console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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
  const getAlreadyVotedVoters = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/votersAlreadyVoted/0/4`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setPageNumber(0);
        setVoters(data.content);
        setTotalPages(data.totalPages);

        console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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
  const getVotersNotVoted = async () => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/votersNotVoted/0/4`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setPageNumber(0);
        setVoters(data.content);
        setTotalPages(data.totalPages);

        console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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
  const handleClickAll = () => {
    setIsSelected(1);
    getVoters();
  };
  const handleClickBlocked = () => {
    setIsSelected(4);
    getBlockedVoters();
  };
  const handleClickNotVoted = () => {
    setIsSelected(3);
    getVotersNotVoted();
  };
  const handleClickVoted = () => {
    setIsSelected(2);
    getAlreadyVotedVoters();
  };
  const getVotersCount = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/voterCount`,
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
        // format 1 — { message: "Bad credentials", statusCode: 400 }
        throw new Error(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const getAlreadyVotedCount = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/voterCount/alreadyVoted`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setAlreadyVoted(data.alreadyVotedVoterCount);
      } else {
        // format 1 — { message: "Bad credentials", statusCode: 400 }
        throw new Error(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const getBlockedVoterCount = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/voterCount/blocked`,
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
        setAreBlocked(data.blockedVoterCount);
      } else {
        // format 1 — { message: "Bad credentials", statusCode: 400 }
        throw new Error(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const fetchPage = async (page) => {
    let query;
    switch (isSelected) {
      case 1:
        query = `http://localhost:8081/api/users/allVoters/${page}/4`;
        break;
      case 2:
        query = `http://localhost:8081/api/users/votersAlreadyVoted/${page}/4`;
        break;
      case 3:
        query = `http://localhost:8081/api/users/votersNotVoted/${page}/4`;
        break;
      case 4:
        query = `http://localhost:8081/api/users/blockedVoters/${page}/4`;
        break;
    }
    let invalidToken = false;
    try {
      const response = await fetch(query, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setVoters(data.content);
        console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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
  const blockVoter = async (email) => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/blockVoter/${email}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "PUT",
        }
      );

      const data = await response.json();
      if (response.ok) {
        setAreBlocked((prev) => prev + 1);
        // console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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

  const handleBlockVoter = async (email) => {
    await blockVoter(email);
    fetchPage(pageNumber);
  };

  const unblockVoter = async (email) => {
    let invalidToken = false;
    try {
      const response = await fetch(
        `http://localhost:8081/api/users/unblockVoter/${email}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "PUT",
        }
      );

      const data = await response.json();
      if (response.ok) {
        setAreBlocked((prev) => prev - 1);
        // console.log(data);
      } else {
        if (data.message) {
          // format 1 — { message: "Bad credentials", statusCode: 400 }
          throw new Error(data.message);
        } else if (data.error) {
          // format 2 — { error: "Unauthorized, token missing or invalid" }
          sessionExpired = true;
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

  const handleUnBlockVoter = async (email) => {
    await unblockVoter(email);
    fetchPage(pageNumber);
  };

  const getCounts = () => {
    switch (isSelected) {
      case 1:
        return voterCount;
      case 2:
        return alreadyVoted;
      case 3:
        return voterCount - alreadyVoted;
      case 4:
        return areBlocked;
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await getVoters();
      if (!sessionExpired) {
        getVotersCount();
        getAlreadyVotedCount();
        getBlockedVoterCount();
      }
    };
    loadData();
  }, []);
  return (
    <div className="adminvoter-container">
      <div className="adminvoter-header">
        <div className="adminvoter-heading">Voters</div>
        <div className="adminvoter-searchbox-container">
          <div className="search-box">
            <i className="ti ti-search"></i>
            <input type="text" placeholder="Search by name or email" />
          </div>
        </div>
      </div>
      <div className="adminvoter-navbar">
        <div
          className={
            isSelected == 1
              ? "navbar-div-style navbar-div-voter-isSelected"
              : "navbar-div-style"
          }
          onClick={handleClickAll}
        >
          All({voterCount})
        </div>
        <div
          className={
            isSelected == 2
              ? "navbar-div-style navbar-div-voter-isSelected"
              : "navbar-div-style"
          }
          onClick={handleClickVoted}
        >
          Voted({alreadyVoted})
        </div>
        <div
          className={
            isSelected == 3
              ? "navbar-div-style navbar-div-voter-isSelected"
              : "navbar-div-style"
          }
          onClick={handleClickNotVoted}
        >
          Not Voted({voterCount - alreadyVoted})
        </div>
        <div
          className={
            isSelected == 4
              ? "navbar-div-style navbar-div-voter-isSelected"
              : "navbar-div-style"
          }
          onClick={handleClickBlocked}
        >
          Blocked ({areBlocked})
        </div>
      </div>
      <div>
        <table>
          <thead>
            <tr>
              <th>Voter</th>
              <th>Email</th>
              <th>Voted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {voters.map((voter) => (
              <tr key={voter.id}>
                <td className="first-col">{voter.name}</td>
                <td>{voter.email}</td>
                <td>{voter.hasVoted ? "Voted" : "Not yet"}</td>
                <td>
                  <span
                    className={
                      voter.isBlocked
                        ? "pill-blocked-voter"
                        : "pill-active-voter"
                    }
                  >
                    {" "}
                    {voter.isBlocked ? "Blocked" : "Active"}
                  </span>
                </td>
                <td className="last-col">
                  {voter.isBlocked ? (
                    <button
                      className="table-btn-voters table-btn-voters-unblock"
                      onClick={() => {
                        handleUnBlockVoter(voter.email);
                      }}
                    >
                      Unlock
                    </button>
                  ) : (
                    <button
                      className="table-btn-voters table-btn-voters-block"
                      onClick={() => {
                        handleBlockVoter(voter.email);
                      }}
                    >
                      Block
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="supress-color">
                Showing from {pageNumber * 4 + 1} to{" "}
                {pageNumber * 4 + voters.length} out of {getCounts()}
              </td>
              <td colSpan={2}>
                <button
                  className="btn-back"
                  disabled={pageNumber === 0}
                  onClick={() => {
                    setPageNumber((prevPage) => {
                      fetchPage(prevPage - 1);
                      return prevPage - 1;
                    });
                  }}
                >
                  <i className="ti ti-arrow-narrow-left"></i>
                </button>
                <button
                  className="btn-forward"
                  disabled={pageNumber >= totalPages - 1}
                  onClick={() => {
                    setPageNumber((prevPage) => {
                      fetchPage(prevPage + 1);
                      return prevPage + 1;
                    });
                  }}
                >
                  <i className="ti ti-arrow-narrow-right"></i>
                </button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default AdminVoters;
