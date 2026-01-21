import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Annexure1.css";

const Annexure3View = () => {
  const navigate = useNavigate();

  return (
    <div className="annexure-wrapper">

      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/store/annexure-3")}>
          ← Back
        </button>
      </div>

      <h2>ABC Analysis – Final Reports</h2>
      <p>Select final annexure to view / download</p>

      <div className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/store/annexure-3/final/a")}
        >
          <h3>ABC Analysis – Annexure A</h3>
          <p>High Value Items</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/annexure-3/final/b")}
        >
          <h3>ABC Analysis – Annexure B</h3>
          <p>Medium Value Items</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/annexure-3/final/c")}
        >
          <h3>ABC Analysis – Annexure C</h3>
          <p>Low Value Items</p>
        </div>

      </div>

    </div>
  );
};

export default Annexure3View;
