import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const Marketing = () => {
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
          Generate Marketing  Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-1")}
        >
          <h3>Marketing Annexure 1</h3>
          <p>Invoice Issued Without Contract</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-2")}
        >
          <h3>Marketing Annexure 2</h3>
          <p>ABC Analysis of Customer</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-3")}
        >
          <h3>Marketing Annexure 3</h3>
          <p>Item Wise Sale Analysis</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-4")}
        >
          <h3>Marketing Annexure 4</h3>
          <p>Customer-Wise Monthly Sales Analysis</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-5")}
        >
          <h3>Marketing Annexure 5</h3>
          <p>Sale Contract Cancelled</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-6")}
        >
          <h3>Marketing Annexure 6</h3>
          <p>Sale Order Pending</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-7")}
        >
          <h3>Marketing Annexure 7</h3>
          <p>Sale Order Need to be Shortclose</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-8")}
        >
          <h3>Marketing Annexure 8</h3>
          <p>Customer Churn Analysis</p>
        </div>
        {/* <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-9")}
        >
          <h3>WB9 (NOT MADE)</h3>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Marketing/Marketing-10")}
        >
          <h3>WB10 (NOT MADE)</h3>
        </div> */}

      </section>
    </div>
  );
};

export default Marketing;
