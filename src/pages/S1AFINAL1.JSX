import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* 🔗 GOOGLE SCRIPT (Annexure-2 Final Data) */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby_lQCq7eDXoeWre8GjEQL7Q2CrRvFs-DNyBuJ6qQ5yHhBYG6_3CuTA7UYaVMubK9rw/exec";

const  S1AFINAL1 = () => {
  const [sheetData, setSheetData] = useState([]);

  /* ===== FETCH FINAL DATA ===== */
  useEffect(() => {
  fetch(GOOGLE_SCRIPT_URL)
    .then(res => res.json())
    .then(result => {
      if (result.status === "error") {
        alert(result.message);
      } else {
        // ✅ IMPORTANT FIX
        setSheetData(result.data || []);
      }
    })
    .catch(err => {
      console.error(err);
      alert("Failed to load Issue Division Final Data");
    });
}, []);


  /* ===== DOWNLOAD EXCEL ===== */
  const downloadExcel = () => {
    if (!sheetData || sheetData.length === 0) {
      alert("No data to download");
      return;
    }

    // Clean data
    const cleanedData = sheetData.map(row =>
      row.map(cell => (cell === null || cell === undefined ? "" : cell))
    );

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(cleanedData, {
      cellDates: true
    });

    // Auto column width
    const colWidths = cleanedData[0]?.map((_, colIndex) => {
      const maxLength = Math.max(
        ...cleanedData.map(row =>
          row[colIndex] ? row[colIndex].toString().length : 10
        )
      );
      return { wch: maxLength + 2 };
    });

    worksheet["!cols"] = colWidths;

    // Workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Annexure 2 Final");

    // Download
    XLSX.writeFile(workbook, "Annexure_2_Final_Data.xlsx");
  };

  return (
    <div className="annexure-wrapper">

      <h2>Annexure 2 – Final Data</h2>
      <p>Sales / Related Records (Processed)</p>

      <button className="send-btn" onClick={downloadExcel}>
        Download Report
      </button>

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
                      backgroundColor: rIndex === 0 ? "#bbf7d0" : "transparent"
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

    </div>
  );
};

export default S1AFINAL1;
