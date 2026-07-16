import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const AP = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">

      {/* ===== HEADER ===== */}
      <header className="store-header">
        <button
          className="back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

        <h1>
          Generate Accounts and Finance  Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-1")}
        >
          <h3>AP1</h3>
          <p>Sampling and vouching selection</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-2")}
        >
          <h3>AP2</h3>
          <p>26 AS Reconciliation-Books vs 26AS</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-3")}
        >
          <h3>AP3</h3>
          <p>ITC reconciliation GSTR 2B vs Books</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-4")}
        >
          <h3>AP4</h3>
          <p>E Invoice reconciliation with Books and GSTR 1</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-5")}
        >
          <h3>AP5</h3>
          <p>E Way bill reconciliation with Books and GSTR 1</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-6")}
        >
          <h3>AP6</h3>
          <p>Bank Loan Interest reconciliation</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-7")}
        >
          <h3>AP7</h3>
          <p>TDS as per Books vs Consofile and challan</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-8")}
        >
          <h3>AP8</h3>
          <p>PF and ESIC computation as per salary register</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-9")}
        >
          <h3>AP9</h3>
           <p>MSME Intererest calculation</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-10")}
        >
          <h3>AP10</h3>
          <p>MSOD vs books reco</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/AP/AP-11")}
        >
          <h3>AP11</h3>
           <p>Electricity /Power LF Incentive working</p>
        </div>

      </section>
    </div>
  );
};

export default AP;
