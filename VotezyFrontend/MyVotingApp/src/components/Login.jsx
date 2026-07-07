import React, { useState } from "react";
import "../css/login.css";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const navigate = useNavigate();
  const handleChangeOnEmail = (e) => {
    setEmail(e.target.value);
  };
  const handleChangeOnPassword = (e) => {
    setPassword(e.target.value);
  };
  const handleSelect = (e) => {
    setRole(e.target.value);
  };

  const handleClick = async (e) => {
    const requestBody = {
      email: email.trim(),
      password: password,
    };
    e.preventDefault();
    console.log("Login clicked");
    try {
      let query;
      if (role == "USER") {
        query = "http://localhost:8081/auth/loginVoter";
      } else {
        query = "http://localhost:8081/auth/loginAdmin";
      }
      const response = await fetch(query, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
      //   console.log(response);
      const data = await response.json();
      console.log(data);
      //   console.log(token);
      if (response.ok) {
        alert("Successfully logged in ");
        localStorage.setItem("token", data.token);
        if (role == "USER") {
          navigate("/dashboard");
        } else {
          navigate("/admin/dashboard");
        }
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
  return (
    <div className="parent">
      <div className="child1">
        <form method="post">
          <div className="child2">
            <div>
              <label htmlFor="email">Email : </label>{" "}
            </div>
            <div>
              <input
                type="text"
                name="email"
                id="email"
                size={25}
                value={email}
                onChange={handleChangeOnEmail}
                placeholder="xyz@gmail.com"
              />{" "}
            </div>
          </div>
          <br />
          <div className="child2">
            <div>
              <label htmlFor="password">Password : </label>{" "}
            </div>
            <div>
              <input
                type="password"
                name="password"
                id="password"
                size={25}
                value={password}
                onChange={handleChangeOnPassword}
              />
            </div>
            <br />
          </div>
          <div className="select">
            <div>
              <select value={role} onChange={handleSelect} id="roles">
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <br />
            <br />
          </div>
          <input
            type="submit"
            value="Login"
            id="btnSubmit"
            onClick={handleClick}
          />
        </form>
      </div>
    </div>
  );
}

export default Login;
