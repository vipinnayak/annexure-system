import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@ajco.com" && password === "123456") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/main", { replace: true });
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-wrapper">

      {/* BACKGROUND SLIDER */}
      <div className="login-slider">
        <div className="slider-track">
          <img src="/ca1.jpg" alt="CA Office" />
          <img src="/ca2.jpg" alt="Audit" />
          <img src="/ca3.jpg" alt="Accounting" />
          <img src="/ca4.jpg" alt="Finance" />

          <img src="/ca1.jpg" alt="" />
          <img src="/ca2.jpg" alt="" />
          <img src="/ca3.jpg" alt="" />
          <img src="/ca4.jpg" alt="" />
        </div>
      </div>

      {/* LOGIN CARD */}
      <div className="login-card-wrapper">
        <div className="login-card">
          <h2>Agrawal Jain & Co.</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <div className="login-note">
            Chartered Accountants • Annexure System
          </div>
        </div>
      </div>

    </div>
  );
};

export default Login;
