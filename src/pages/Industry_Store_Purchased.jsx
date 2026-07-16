import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Store.css"; // same CSS reuse

const Indutry_Store_Purchased = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">

      {/* ===== HEADER ===== */}
      <header className="store-header">
        <button
          className="back-btn"
          onClick={() => navigate("/IndustryPrimeHome")}
        >
          ← Back
        </button>

        <h1>
          Generate Store Purchase Annexure
          <span>Agrawal Jain & Co.</span>
        </h1>
      </header>

      {/* ===== CARD SECTION ===== */}
      <section className="store-card-section">

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-1")}
        >
          <h3>SP1</h3>
          <p>Loss due to increase in Price from previous purchase from same supplier</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-2")}
        >
          <h3>SP2</h3>
          <p>Loss due to increase in Price from previous purchase from Different supplier</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-3")}
        >
          <h3>SP3</h3>
          <p>Same day Same Material Purchased at different price from same supplier</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-4")}
        >
          <h3>SP4</h3>
          <p>Same day Same Material Purchased at different price from Different supplier</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-5")}
        >
          <h3>SP5</h3>
          <p>PO Cancelled and new PO made at higher rate</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-6")}
        >
          <h3>SP6</h3>
          <p>Material Excess Received against PO for more than 10 percent</p>
        </div>

        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-7")}
        >
          <h3>SP7</h3>
          <p>ABC Analysis of Suppliers</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-8")}
        >
          <h3>SP8</h3>
          <p>Old PO Pending and New PO made at higher rate and Executed</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-9")}
        >
          <h3>SP9</h3>
           <p>Frequency of Purchase Orders</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-10")}
        >
          <h3>SP10</h3>
           <p>Material Received without Purchase Order</p>
        </div>
        <div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-11")}
        >
          <h3>SP11</h3>
           <p>Delay in Preparation of PO for more than 30 days from order date</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-12")}
        >
          <h3>SP12</h3>
           <p>Material Ordered without Indent</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-13")}
        >
          <h3>SP13</h3>
           <p>Less/ No Discount given by same supplier on different items</p>
        </div>

<div
          className="store-card"
          onClick={() => navigate("/Industry_Store_purchased-14")}
        >
          <h3>SP14</h3>
           <p>Multiple PO Pending for Same Item in Same Division</p>
        </div>



      </section>
    </div>
  );
};

export default Indutry_Store_Purchased;
