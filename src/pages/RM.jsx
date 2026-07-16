import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const RM = () => {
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
          Generate Raw-Material  Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/RM/RM-1")}
        >
          <h3>R1</h3>
          <p>Analysis of lapsed Delivery Orders (DOs).</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/RM/RM-2")}
        >
          <h3>R2</h3>
          <p>DO PENDING TO BE LIFTED</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/RM/RM-3")}
        >
          <h3>R3</h3>
          <p>PO PENDING TO BE LIFTED</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/RM/RM-4")}
        >
          <h3>R4</h3>
          <p>PURCHASE ORDER NEED TO BE SHORT CLOSE</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/RM/RM-5")}
        >
          <h3>R5</h3>
          <p>TDS PENDING</p>
        </div>
         <div
          className="store-card"
          onClick={() => navigate("/RM/RM-6")}
        >
          <h3>R6</h3>
          <p>FREIGHT SHORTAGE DEDUCTION OF TRANSPORTER</p>
        </div>
         {/* <div
          className="store-card"
          onClick={() => navigate("/RM/RM-7")}
        >
          <h3>R7</h3>
          <p>Tracking of pending TDS refunds for secl transactions</p>
        </div>
         <div
          className="store-card"
          onClick={() => navigate("/RM/RM-8")}
        >
          <h3>R8</h3>
          <p>Tracking of pending TDS refunds for secl transactions</p>
        </div>
         <div
          className="store-card"
          onClick={() => navigate("/RM/RM-9")}
        >
          <h3>R9</h3>
          <p>Tracking of pending TDS refunds for secl transactions</p>
        </div>
         <div
          className="store-card"
          onClick={() => navigate("/RM/RM-10")}
        >
          <h3>R10</h3>
          <p>Tracking of pending TDS refunds for secl transactions</p>
        </div> */}

        
      </section>
    </div>
  );
};

export default RM;
