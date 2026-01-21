import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { useNavigate } from "react-router-dom";
import "../styles/Annexure1.css";

/* 🔗 SAME GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzWyzyMJ5H_5MQE0yKgueOGTYvbQRml8RlO5iB6Eq_b_IGtFeGtrt1v1jEW0uFRD111/exec";

const PurchaseOrder = () => {
  const navigate = useNavigate();
  const [sheetData, setSheetData] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ===== FETCH FINAL DATA ===== */
  useEffect(() => {
    fetch(`${GOOGLE_SCRIPT_URL}?annexure=Purchase Order A1`)
      .then((res) => res.json())
      .then((data) => {
        setSheetData(data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load Annexure 3 Final Data");
        setLoading(false);
      });
  }, []);

  /* ===== DOWNLOAD EXCEL ===== */
  const downloadExcel = () => {
    if (!sheetData || sheetData.length === 0) {
      alert("No data to download");
      return;
    }

    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Annexure 3 Final");

    XLSX.writeFile(workbook, "Annexure_3_Final_Data.xlsx");
  };

  return (
    <div className="annexure-wrapper">

      {/* TOP BAR */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <button className="send-btn" onClick={downloadExcel}>
          ⬇ Download Excel
        </button>
      </div>

      <h2>Annexure 3 – Final Data</h2>
      <p>Stock Register (Processed)</p>

      {loading ? (
        <p>Loading final data...</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <tbody>
              {sheetData.map((row, rIndex) => (
                <tr key={rIndex}>
                  {row.map((cell, cIndex) => (
                    <td
                      key={cIndex}
                      style={{
                        fontWeight: rIndex === 0 ? "600" : "normal",
                        backgroundColor:
                          rIndex === 0 ? "#bbf7d0" : "transparent"
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default PurchaseOrder;
