import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* 🔗 GOOGLE SCRIPT (Annexure-3 Final Data) */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzGsneNPn7dRVFGKtSsUKsO-JmkVCn3p523hnEJ5-urgDLRT--_r8uHPC3rGf_ht5aqbQ/exec";

const Annexure3Final = () => {
  const navigate = useNavigate();
  const [sheetData, setSheetData] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ===== FETCH FINAL DATA ===== */
  useEffect(() => {
    fetch(GOOGLE_SCRIPT_URL)
      .then(res => res.json())
      .then(data => {
        if (data.status === "error") {
          alert(data.message);
        } else {
          setSheetData(data);
        }
      })
      .catch(() => alert("Failed to load Annexure 3 Final Data"))
      .finally(() => setLoading(false));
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
    XLSX.utils.book_append_sheet(workbook, worksheet, "Annexure 3 Final");

    // Download
    XLSX.writeFile(workbook, "Annexure_3_Final_Data.xlsx");
  };

  return (
    <div className="annexure-wrapper">

      {/* TOP BAR */}
      <div className="top-bar">
        <button
          className="back-btn"
          onClick={() => navigate("/store/annexure-3")}
        >
          ← Back
        </button>

        <button className="send-btn" onClick={downloadExcel}>
          ⬇ Download Report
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

export default Annexure3Final;
