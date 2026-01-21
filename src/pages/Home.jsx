import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="home-wrapper">

      
      <header className="home-header">

  <button className="back-btn" onClick={() => navigate("/main")}>
    ← Back
  </button>

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>

  <img src="/head.jpg" className="header-bg" />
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

        <div className="card dark-card">
          <h3>Demo 2</h3>
          <p>Future MIS integration</p>
        </div>

        <div className="card dark-card">
          <h3>Demo 3</h3>
          <p>Audit & compliance support</p>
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
          <img src="/ad1.jpg" alt="ad1" />
          <img src="/ad2.jpg" alt="ad2" />
          <img src="/ad3.jpg" alt="ad3" />
          <img src="/ad4.jpg" alt="ad4" />

          <img src="/ad1.jpg" alt="ad1" />
          <img src="/ad2.jpg" alt="ad2" />
          <img src="/ad3.jpg" alt="ad3" />
          <img src="/ad4.jpg" alt="ad4" />
        </div>
      </section>

    </div>
  );
};

export default Home;
