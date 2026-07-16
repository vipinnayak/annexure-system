import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css";

const IndustryStore = () => {
  const navigate = useNavigate();

  const handleClick = (title) => {
    alert(`${title} clicked`);
  };

  return (
    <div className="store-wrapper">

      {/* ===== HEADER ===== */}
      <header className="store-header">

        {/* BACK BUTTON */}
       <button
          className="back-btn"
          onClick={() => navigate("/IndustryPrimeHome")}   // ✅ FIX HERE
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

  {/* Annexure 1 */}
  {/* <div className="store-card" onClick={() => navigate("/store/annexure-1")}>
    <h3>Generate Stocksheet Report</h3>
    <p>Purchase Records</p>
  </div> */}


  {/* Annexure 2 */}
  {/* <div className="store-card" onClick={() => navigate("/store/annexure-2")}>
    <h3>Stock Sheet + Stock Sheet</h3>
    <p>Sales Records</p>
  </div> */}

  {/* Indent */}
  {/* <div className="store-card" onClick={() => navigate("/store/indent-report")}>
    <h3>Indent Report</h3>
    <p>Indent / Requirement Analysis</p>
  </div> */}

  {/* ABC */}
  {/* <div className="store-card" onClick={() => navigate("/store/annexure-3")}>
    <h3>Generate ABC Analysis</h3>
    <p>Stock Register</p>
  </div> */}
   {/* <div className="store-card" onClick={() => navigate("/store/issue-report")}>
    <h3>Issue Sheet(Company Comparision)</h3>
    <p>Stock Register</p>
  </div> */}

   <div className="store-card" onClick={() => navigate("/IndustryStore1")}>
    <h3>Industry Store Annexure 1</h3>
    <p>Items having Opening Stock But also purchased from Period to Period, Not Issued till Period</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore2")}>
    <h3>Industry Store Annexure 2</h3>
    <p>Items having no opening stock and purchased from Period to Period however not issued till Period </p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore3")}>
    <h3>Industry Store Annexure 3</h3>
    <p>Material excess purchased compare to consumption</p>
  </div>
  <div className="store-card" onClick={() => navigate("/IndustryStore5")}>
    <h3>Industry Store Annexure 5</h3>
    <p>New Indent Approved, Old Ident pending Same Divi Same Item</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore11")}>
    <h3>Industry Store Annexure 11</h3>
    <p>Division Wise Consumption</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore15")}>
    <h3>Industry Store Annexure 15</h3>
    <p>Pending Indent List as on date</p>
  </div>
    {/* <div className="store-card" onClick={() => navigate("/IndustryStore16")}>
    <h3>Industry Store Annexure 16</h3>
    <p>Material purchased from Period to Period but not issued till Period</p>
  </div> */}
    <div className="store-card" onClick={() => navigate("/IndustryStore7")}>
    <h3>Industry Store Annexure 7</h3>
    <p>Indent Preparation to Approval date (30 Days)</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore8")}>
    <h3>Industry Store Annexure 8</h3>
    <p>Slow Moving List</p>
    <p>Criteria: Opening Stock Period but not issued from Period to Period (Reported Closing Value More than Value/-)</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore9")}>
    <h3>Industry Store Annexure 9</h3>
    <p>Non Moving List</p>
    <p>Criteria: Opening Stock Period and consumpton Slow observed (Reported Closing Value More than Value/-)</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore10")}>
    <h3>Industry Store Annexure 10</h3>
   <p>Excess stock kep _ Months Consumption</p>
  </div>
    {/* <div className="store-card" onClick={() => navigate("/store/store_annexure-11")}>
    <h3>S11</h3>
    <p>Division Wise Consumption</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-12")}>
    <h3>S12</h3>
    <p>Top SMS Item Consumption Analysis</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-13")}>
    <h3>S13</h3>
    <p>Item wise and Group wise Consumption Analysis- SID</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-14")}>
    <h3>S14</h3>
    <p>Analysis of Indent v/s  PO v/s GRN</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-15")}>
    <h3>S15</h3>
    <p>Two or more Indent pending for same item and division</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-16")}>
    <h3>S16</h3>
    <p>Pending Indent List</p>
  </div>
    <div className="store-card" onClick={() => navigate("/store/store_annexure-17")}>
    <h3>S17</h3>
    <p>Stock  available but indent approved for same item</p>
  </div> */}
    <div className="store-card" onClick={() => navigate("/IndustryStore18")}>
    <h3>S18</h3>
    <p>ABC ANALYSIS</p>
    <p>Closing Value</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore19")}>
    <h3>S19</h3>
    <p>ABC ANALYSIS</p>
    <p>Consumption</p>
    
  </div>
    {/* <div className="store-card" onClick={() => navigate("/IndustryStore10")}>
    <h3>S20(NOTE MADE)</h3>
    
  </div> */}
    <div className="store-card" onClick={() => navigate("/IndustryStore21")}>
    <h3>S21</h3>
     <p>Having zero qty with Negative value</p>
  </div>
    <div className="store-card" onClick={() => navigate("/IndustryStore22")}>
    <h3>S22</h3>
    <p>Having zero qty with value</p>
  </div>

</section>


    </div>
  );
};

export default IndustryStore;
