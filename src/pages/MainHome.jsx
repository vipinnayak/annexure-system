import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MainHome.css";

import lighthouseLogo from "../assets/lighthouselogo.jpeg";
import industryLogo from "../assets/ip.jpeg";
import tallyLogo from "../assets/tp.jpeg";
import officeBg from "../assets/officebg.jpg";
import SapLogo from '../assets/SapLogo.jpg'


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
            onClick={() => navigate("/home")}
          >
            <img src={lighthouseLogo} alt="Lighthouse ERP" />
            <h3>Lighthouse</h3>
            <p>Audit • Annexure • MIS</p>
          </div>

          {/* 🏭 Industry */}
          <div
  className="system-card active"
  onClick={() => navigate("/IndustryPrimeHome")}
>
  <img src={industryLogo} alt="IndustryPrimeHome" />
  <h3>Industry Prime</h3>
  <p>Manufacturing & Compliance</p>
</div>
 <div
  className="system-card active"
  onClick={() => navigate("/tallyhome")}
>
  <img src={tallyLogo} alt="Tally System" />
  <h3>Tally</h3>
  <p>Accounts & GST Integration</p>
</div>

 <div
  className="system-card active"
  onClick={() => navigate("/saphome")}
>
  <img src={SapLogo} alt="Tally System" />
  <h3>SAP</h3>
  <p>Accounts & GST Integration</p>
</div>

          {/* 📊 Tally */}
          {/* <div className="system-card disabled">
            <img src={tallyLogo} alt="Tally System" />
            <h3>Tally</h3>
            <p>Accounts & GST Integration</p>
            <span className="coming-soon">Coming Soon</span>
          </div> */}

        </div>
      </div>
    </div>
  );
};

export default MainHome;
