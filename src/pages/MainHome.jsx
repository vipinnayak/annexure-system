import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MainHome.css";

import lighthouseLogo from "../assets/lighthouselogo.jpeg";
import industryLogo from "../assets/ip.jpeg";
import tallyLogo from "../assets/tp.jpeg";
import officeBg from "../assets/officebg.jpg";

const MainHome = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };

  return (
    <div
      className="mainhome-wrapper"
      style={{ backgroundImage: `url(${officeBg})` }}
    >
      {/* HEADER BAR */}
      <div className="top-bar">
        <div className="firm-name">Agrawal Jain & Co.</div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="content-area">
        <h2 className="page-title">Select System</h2>

        <div className="system-grid">

          {/* 🔦 Lighthouse */}
          <div
            className="system-card active"
            onClick={() => navigate("/companies")}
          >
            <img src={lighthouseLogo} alt="Lighthouse ERP" />
            <h3>Lighthouse</h3>
            <p>Audit • Annexure • MIS</p>
          </div>

          {/* 🏭 Industry */}
          <div className="system-card disabled">
            <img src={industryLogo} alt="Industry System" />
            <h3>Industry</h3>
            <p>Manufacturing & Compliance</p>
            <span className="coming-soon">Coming Soon</span>
          </div>

          {/* 📊 Tally */}
          <div className="system-card disabled">
            <img src={tallyLogo} alt="Tally System" />
            <h3>Tally</h3>
            <p>Accounts & GST Integration</p>
            <span className="coming-soon">Coming Soon</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MainHome;
