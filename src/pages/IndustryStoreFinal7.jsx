import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";
import { useNavigate } from "react-router-dom";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxzBZzaCN4QNdbpOBQhACTmpNQ8-hLeQRnZdVlU58uoi5ZfGv8PTfBJ_5wzBtsCHuir/exec";

const IndustryStoreFinal7 = () => {
  const [sheetData, setSheetData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(GOOGLE_SCRIPT_URL)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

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

  // ===========================
  // Date Formatter
  // ===========================
  const formatCell = (cell) => {
    if (cell === null || cell === undefined || cell === "") return "";

    if (typeof cell === "string") {
      // ISO Date
      if (/^\d{4}-\d{2}-\d{2}T/.test(cell)) {
        const d = new Date(cell);

        if (!isNaN(d.getTime())) {
          const day = String(d.getDate()).padStart(2, "0");
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const year = d.getFullYear();

          return `${day}-${month}-${year}`;
        }
      }

      // YYYY-MM-DD
      if (/^\d{4}-\d{2}-\d{2}$/.test(cell)) {
        const [year, month, day] = cell.split("-");
        return `${day}-${month}-${year}`;
      }
    }

    return cell;
  };

  // ===========================
  // Download Excel
  // ===========================
  const downloadExcel = () => {
    if (!sheetData || sheetData.length === 0) {
      alert("No data to download");
      return;
    }

    const cleanedData = sheetData.map((row) =>
      row.map((cell) => formatCell(cell))
    );

    const worksheet = XLSX.utils.aoa_to_sheet(cleanedData);

    const colWidths = cleanedData[0]?.map((_, colIndex) => {
      const maxLength = Math.max(
        ...cleanedData.map((row) =>
          row[colIndex] ? row[colIndex].toString().length : 10
        )
      );

      return {
        wch: Math.min(maxLength + 2, 40),
      };
    });

    worksheet["!cols"] = colWidths;

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Final Data"
    );

    XLSX.writeFile(
      workbook,
      "Indent Preparation to Approval date (>30 Days).xlsx"
    );
  };

  return (
    <div className="annexure-wrapper">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h2>Indent Preparation to Approval date (30 Days)</h2>

      <button
        className="send-btn"
        onClick={downloadExcel}
      >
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
                      fontWeight:
                        rIndex === 4 ? "600" : "normal",
                      backgroundColor:
                        rIndex === 4
                          ? "#bbf7d0"
                          : "transparent",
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

export default IndustryStoreFinal7;