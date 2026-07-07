import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/Home.css";
function Home() {
  const navigate = useNavigate();
  const handleLogin = (e) => {
    navigate("/login");
  };
  const handleRegister = (e) => {
    navigate("/register");
  };
  return (
    <div className="parentHome">
      <div className="childHome">
        <div>
          <h4>Create a new Account </h4>
          <div className="child2Home">
            <div>
              <button className="btnRegister" onClick={handleRegister}>
                Register
              </button>
            </div>
          </div>
        </div>
        <br />
        <div>
          <h4>Already have an account </h4>
          <div>
            <button className="btnLogin" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
