import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* 🔗 GOOGLE SCRIPT GET URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzsu-8MXDB_2WjijUc2iZuH0bIdWsCI99ZzEpUFc_g9ecYvNH6WDb1h4uZAzML-L_w7rQ/exec";

const IssueDivision3 = () => {
  const [sheetData, setSheetData] = useState([]);

  /* ===== FETCH FINAL DATA FROM GOOGLE SHEET ===== */
  useEffect(() => {
    fetch(GOOGLE_SCRIPT_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "error") {
          alert(data.message);
        } else {
          setSheetData(data);
        }
      })
      .catch(() => alert("Failed to load Indent Annexure 1 data"));
  }, []);

  /* ===== DOWNLOAD EXCEL ===== */
  const downloadExcel = () => {
    if (!sheetData || sheetData.length === 0) {
      alert("No data to download");
      return;
    }

    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Indent-A1");
    XLSX.writeFile(wb, "Issue_Report_Annexure_1.xlsx");
  };

  return (
    <div className="annexure-wrapper">
      <h2>Issue Division – October to December</h2>

      <button className="send-btn" onClick={downloadExcel}>
        Download Excel
      </button>

      <div className="table-wrapper">
        <table>
          <tbody>
            {sheetData.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssueDivision3;
