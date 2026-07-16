import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const WB = () => {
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
          Generate Web-Bridge  Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-1")}
        >
          <h3>WB1</h3>
          <p>Cancelled Vehicles- Outward ERP</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-2")}
        >
          <h3>WB2</h3>
          <p>Gate out not done for outward vehicles</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-3")}
        >
          <h3>WB3</h3>
          <p>Loading Efficiency- More than 12  Hours upto 24hr</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-4")}
        >
          <h3>WB4</h3>
          <p>Loading Efficiency- More than 6 Hr upto 12 Hours</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-5")}
        >
          <h3>WB5</h3>
        <p>Loading Efficiency- More than 24 Hr</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-6")}
        >
          <h3>WB6</h3>
          <p>Loading Efficiency- less than 6 Hr</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-7")}
        >
          <h3>WB7</h3>
          <p>UnLoading Efficiency-More than 12 Hours upto 24hr</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-8")}
        >
          <h3>WB8</h3>
          <p>UnLoading Efficiency- More than 6 Hr upto 12 Hours</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-9")}
        >
          <h3>WB9</h3>
           <p>UnLoading Efficiency- More than 24 Hr</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-10")}
        >
          <h3>WB10</h3>
           <p>UnLoading Efficiency- less than 6 Hr</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/WB/WB-11")}
        >
          <h3>WB11</h3>
           <p>Loading Efficiency less than 30 Minutes</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-12")}
        >
          <h3>WB12</h3>
            <p>Un-Loading Efficiency less than 30 Minutes</p>
        </div>

{/* <div
          className="store-card"
          onClick={() => navigate("/WB/WB-13")}
        >
          <h3>WB13</h3>
           <p>Loading Efficiency 12-24 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-14")}
        >
          <h3>WB14</h3>
           <p> Loading Efficiency 6-12 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-15")}
        >
          <h3>WB15</h3>
           <p>loading Efficiency &lt; 6 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-16")}
        >
          <h3>WB16</h3>
           <p>Vehicles Gate-In After 6 PM (Outward)</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-17")}
        >
          <h3>WB17</h3>
           <p>Weighbridge In& Out time difference less than 20 minutes – outward Vehicles</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-18")}
        >
          <h3>WB18</h3>
           <p>Gate out before wb out</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/WB/WB-19")}
        >
          <h3>WB19</h3>
           <p>Vehicles left the plant but Gate out not done (Outward)</p>
        </div> */}


      </section>
    </div>
  );
};

export default WB;
