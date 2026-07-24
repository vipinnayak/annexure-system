import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css";

const Store = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">
      {/* ===== HEADER ===== */}
      <header className="store-header">
        {/* BACK BUTTON */}
        <button
          className="back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

        <h1>
          Generate Store Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">
        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-1")}
        >
          <h3>S1</h3>
          <p>
            Material purchased from Period to Period but not issued till
            Period which is already in stock
          </p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-2")}
        >
          <h3>S2</h3>
          <p>Material purchased from Period to Period but not issued till Period</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-3")}
        >
          <h3>S3</h3>
          <p>Material excess purchased compare to consumption</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-7")}
        >
          <h3>S7</h3>
          <p>Stock Movement Analysis</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-8")}
        >
          <h3>S8</h3>
          <p>Non Moving List</p>
          <p>
            Criteria: Opening Stock Period but not issued from Period to Period
            (Reported Closing Value More than Value/-)
          </p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-9")}
        >
          <h3>S9</h3>
          <p>Slow Moving List</p>
          <p>
            Criteria: Opening Stock Period and consumption Slow observed
            (Reported Closing Value More than Value/-)
          </p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-10")}
        >
          <h3>S10</h3>
          <p>Excess stock kept _ Months Consumption</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-11")}
        >
          <h3>S11</h3>
          <p>Division Wise Consumption</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-15")}
        >
          <h3>S15</h3>
          <p>Two or more Indent pending for same item and division</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-16")}
        >
          <h3>S16</h3>
          <p>Pending Indent List</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-18")}
        >
          <h3>S18</h3>
          <p>ABC ANALYSIS</p>
          <p>Closing Value</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-19")}
        >
          <h3>S19</h3>
          <p>ABC ANALYSIS</p>
          <p>Consumption</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-21")}
        >
          <h3>S21</h3>
          <p>Having zero qty with Negative value</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/store/store_annexure-22")}
        >
          <h3>S22</h3>
          <p>Having zero qty with value</p>
        </div>
      </section>
    </div>
  );
};

export default Store;