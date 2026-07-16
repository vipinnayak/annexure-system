import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const OD = () => {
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
          onClick={() => navigate("/OD/OD-1")}
        >
          <h3>OD1</h3>
          <p>PF Calculation (Short/Excess of Prescribed Limit)</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-2")}
        >
          <h3>OD2</h3>
          <p>PF Calculation (Short/Excess of Prescribed Non-Limit)</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-3")}
        >
          <h3>OD3</h3>
          <p>  ESI Calculation (Short/Excess of Prescribed Limit)</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-4")}
        >
          <h3>OD4</h3>
          <p>  ESI Calculation (Short/Excess of Prescribed Non-Limit)</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-5")}
        >
          <h3>OD5</h3>
        <p>Minimum Wages Compliance Check</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-6")}
        >
          <h3>OD6</h3>
          <p>Identification of Non-Punching Details in Attendance</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-7")}
        >
          <h3>OD7</h3>
          <p>Identification of Late Come-in and Early Out Time of Emp</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-8")}
        >
          <h3>OD8</h3>
          <p> Identification and Calculation of Sandwich Rule</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-9")}
        >
          <h3>OD9</h3>
           <p> Leave Calculation for EL/CL as per Prescribed Policy</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/OD/OD-10")}
        >
          <h3>OD10</h3>
           <p>Salary Check</p>
        </div>
        {/* <div
          className="store-card"
          onClick={() => navigate("/OD/OD-11")}
        >
          <h3>WB11</h3>
           <p>Gate Out Not Done (Outward)</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-12")}
        >
          <h3>WB12</h3>
            <p>loading Efficiency &gt; 24 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-13")}
        >
          <h3>WB13</h3>
           <p>Loading Efficiency 12-24 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-14")}
        >
          <h3>WB14</h3>
           <p> Loading Efficiency 6-12 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-15")}
        >
          <h3>WB15</h3>
           <p>loading Efficiency &lt; 6 Hours</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-16")}
        >
          <h3>WB16</h3>
           <p>Vehicles Gate-In After 6 PM (Outward)</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-17")}
        >
          <h3>WB17</h3>
           <p>Weighbridge In& Out time difference less than 20 minutes – outward Vehicles</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-18")}
        >
          <h3>WB18</h3>
           <p>Gate out before wb out</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/OD/OD-19")}
        >
          <h3>WB19</h3>
           <p>Vehicles left the plant but Gate out not done (Outward)</p>
        </div> */}


      </section>
    </div>
  );
};

export default OD;
