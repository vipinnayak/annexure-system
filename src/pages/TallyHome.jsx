import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const TallyHome = () => {
  const navigate = useNavigate();

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="home-wrapper">
      {/* ===== HEADER ===== */}
      <header className="home-header">
        <button
          className="back-btn"
          onClick={() => navigate("/main")}
        >
          ← Back
        </button>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

        <img
          src="/head.jpg"
          alt="Agrawal Jain & Co. Banner"
          className="header-bg"
        />

        <div className="header-content">
          <h1>
            Agrawal Jain & Co.
            <span>Annexure System</span>
          </h1>
        </div>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="card-section">
        <div
          className="card dark-card"
          onClick={() => navigate("/store")}
        >
          <h3>Store</h3>
          <p>Generate and manage annexure securely</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/AP")}
        >
          <h3>Accounts and Finance</h3>
          <p>Web-based reports & integration annexures</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/Marketing")}
        >
          <h3>Marketing</h3>
          <p>Web-based reports & integration annexures</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/WB")}
        >
          <h3>Web-Bridge</h3>
          <p>Web-based reports & integration annexures</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/SP")}
        >
          <h3>Store and Purchase</h3>
          <p>Web-based reports & integration annexures</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/RM")}
        >
          <h3>Raw-Material</h3>
          <p>Web-based reports & integration annexures</p>
        </div>

        <div
          className="card dark-card"
          onClick={() => navigate("/OD")}
        >
          <h3>Other Department (ERP, HR, VIGILANCE)</h3>
          <p>Web-based reports & integration annexures</p>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="content-section">
        <h2>About Agrawal Jain & Co.</h2>
        <p>
          Agrawal Jain & Co. is a professional Chartered Accountancy firm
          providing expert services in taxation, auditing, compliance,
          and financial advisory. The firm focuses on accuracy,
          transparency, and timely delivery of statutory requirements.
        </p>
      </section>

      {/* ===== STORE INFO ===== */}
      <section className="content-section light">
        <h2>About Store Annexure System</h2>
        <p>
          The Store Annexure System is designed to digitally generate,
          organize, and manage annexures required for audits and
          assessments. This system minimizes manual errors, improves
          efficiency, and ensures structured documentation.
        </p>
      </section>

      {/* ===== ADS / SLIDER ===== */}
      <section className="ads-section">
        <div className="ads-track">
          <img src="/ad1.jpg" alt="Advertisement 1" />
          <img src="/ad2.jpg" alt="Advertisement 2" />
          <img src="/ad3.jpg" alt="Advertisement 3" />
          <img src="/ad4.jpg" alt="Advertisement 4" />

          <img src="/ad1.jpg" alt="Advertisement 1" />
          <img src="/ad2.jpg" alt="Advertisement 2" />
          <img src="/ad3.jpg" alt="Advertisement 3" />
          <img src="/ad4.jpg" alt="Advertisement 4" />
        </div>
      </section>
    </div>
  );
};

export default TallyHome;