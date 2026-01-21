import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* 🔗 GOOGLE SCRIPT – ANNEXURE 2 FINAL DATA */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwoPr8yD2wY3pAA3BOy9Ty4vR1L079kwpPA9CnCEjiNej9EGZpxWvgHt6U6xo_FPymqZw/exec";

const IssueDivisionFinal = () => {
  const [sheetData, setSheetData] = useState([]);

  /* ===== FETCH FINAL DATA ===== */
  useEffect(() => {
    fetch(GOOGLE_SCRIPT_URL)
      .then(res => res.json())
      .then(data => {
        // ✅ remove completely empty rows
        const cleaned = data.filter(row =>
          row.some(cell => cell !== "" && cell !== null)
        );
        setSheetData(cleaned);
      })
      .catch(() => alert("Failed to load Issue Division Final Data"));
  }, []);

  /* ===== DOWNLOAD EXCEL ===== */
  const downloadExcel = () => {
    if (!sheetData.length) {
      alert("No data to download");
      return;
    }

    const cleanedData = sheetData.map(row =>
      row.map(cell => (cell === null || cell === undefined ? "" : cell))
    );

    const worksheet = XLSX.utils.aoa_to_sheet(cleanedData);

    // ✅ Auto column width
    worksheet["!cols"] = cleanedData[0].map((_, colIndex) => ({
      wch: Math.max(
        ...cleanedData.map(row =>
          row[colIndex] ? row[colIndex].toString().length : 10
        )
      ) + 2
    }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Issue Division Final"
    );

    XLSX.writeFile(workbook, "Issue_Division_Final.xlsx");
  };

  return (
    <div className="annexure-wrapper">
      <h2>Issue Division Final</h2>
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
                      fontWeight: rIndex <= 1 ? "600" : "normal",
                      backgroundColor:
                        rIndex <= 1 ? "#bbf7d0" : "transparent"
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

export default IssueDivisionFinal;
