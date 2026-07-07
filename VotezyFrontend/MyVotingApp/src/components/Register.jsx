import React, { useState } from "react";
import "../css/Register.css";
import { useNavigate } from "react-router-dom";
function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleChangeOnPassword = (e) => {
    setPassword(e.target.value.trim());
  };
  const handleChangeOnEmail = (e) => {
    setEmail(e.target.value.trim());
  };
  const handleChangeOnName = (e) => {
    setName(e.target.value);
  };

  const handleClick = async (e) => {
    e.preventDefault();
    const requestBody = {
      email: email,
      name: name.trim(),
      password: password,
    };
    try {
      const response = await fetch("http://localhost:8081/auth/registerVoter", {
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
        method: "POST",
      });
      const data = await response.json();
      console.log(data);
      console.log(response.ok);
      if (response.ok) {
        alert("User Registered successfully");
        navigate("/login");
      } else {
        // handle all 3 error formats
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
    <div className="parentRegister">
      <div className="child1Register">
        <form method="post">
          <div className="child2Register">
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
          <div className="child2Register">
            <div>
              <label htmlFor="username">Name : </label>{" "}
            </div>
            <div>
              <input
                type="text"
                name="username"
                id="username"
                size={25}
                value={name}
                onChange={handleChangeOnName}
              />
            </div>
          </div>
          <br />
          <div className="child2Register">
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
          </div>
          <br />
          <input
            type="submit"
            value="Register"
            id="btnSubmitRegister"
            onClick={handleClick}
          />
        </form>
      </div>
    </div>
  );
}

export default Register;
