import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Annexure1.css";

const AnnexureDownloads = () => {
  const navigate = useNavigate();

  const annexures = [
    "Annexure-1",
    "Annexure-2",
    // "Annexure-3",
    "Annexure-4",
    "Annexure-5",
    // "Annexure-6",
    // "Annexure-7",
    // "Annexure-8",
    // "Annexure-9"
  ];

  const handleDownload = (annexure) => {
    navigate(`/store/${annexure.toLowerCase()}/final`);
  };

  return (
    <div className="annexure-wrapper">

      <button className="back-btn" onClick={() => navigate("/store/annexure-1")}>
        ← Back to Store
      </button>

      <h2>Download Final Annexures</h2>
      <p>Select annexure to download final data</p>

      {annexures.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#ecfdf5",
            padding: "14px 18px",
            marginBottom: "12px",
            borderRadius: "10px"
          }}
        >
          <strong>{item}</strong>

          <button
            className="send-btn"
            onClick={() => handleDownload(item)}
          >
            Download
          </button>
        </div>
      ))}

    </div>
  );
};

export default AnnexureDownloads;
