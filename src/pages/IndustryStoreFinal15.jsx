import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";
import { useNavigate } from "react-router-dom";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxgcOG2VrDBPcFjGdgkC8cVPddcybWXrCkdhEIxTDgABF4HLAQypl7iL-bnSxk1oFpiiw/exec";

const IndustryStoreFinal15 = () => {
  const [sheetData, setSheetData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(GOOGLE_SCRIPT_URL)
      .then((res) => res.json())
      .then((data) => {
        console.log("Google Sheet Data:", data);

        if (data.status === "error") {
          alert(data.message);
        } else {
          setSheetData(data);
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load Final Data");
      });
  }, []);

  // ==========================
  // Date Format Function
  // ==========================
  const formatCell = (cell) => {
    if (cell === null || cell === undefined || cell === "") return "";

    if (
      typeof cell === "string" &&
      /^\d{4}-\d{2}-\d{2}T/.test(cell)
    ) {
      const d = new Date(cell);

      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();

      return `${day}-${month}-${year}`;
    }

    return cell;
  };

  // ==========================
  // Download Excel
  // ==========================
  const downloadExcel = () => {
    if (!sheetData || sheetData.length === 0) {
      alert("No data to download");
      return;
    }

    const cleanedData = sheetData.map((row) =>
      row.map((cell) => formatCell(cell))
    );

    const worksheet = XLSX.utils.aoa_to_sheet(cleanedData);

    const colWidths = cleanedData[0].map((_, colIndex) => {
      const maxLength = Math.max(
        ...cleanedData.map((row) =>
          row[colIndex] ? row[colIndex].toString().length : 10
        )
      );
      return { wch: maxLength + 2 };
    });

    worksheet["!cols"] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Pending Indent List"
    );

    XLSX.writeFile(workbook, "Pending Indent List as on date.xlsx");
  };

  return (
    <div className="annexure-wrapper">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2>Pending Indent List as on date</h2>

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
                      fontWeight: rIndex === 4 ? "600" : "normal",
                      backgroundColor:
                        rIndex === 4 ? "#bbf7d0" : "transparent",
                    }}
                  >
                    {formatCell(cell)}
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

export default IndustryStoreFinal15;