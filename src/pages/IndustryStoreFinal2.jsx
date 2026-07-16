import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";
import { useNavigate } from "react-router-dom";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxe-RZD6JLajGTs1zybb4ArKj2Y-ZN0bypASXOfVdChSbBINZc8TPlnPEQeLq9nHma-/exec";

const IndustryStoreFinal2 = () => {
  const [sheetData, setSheetData] = useState([]);
  const navigate = useNavigate();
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
      .catch(() => alert("Failed to load Final Data"));
  }, []);

  /* ===== DOWNLOAD EXCEL ===== */
  const downloadExcel = () => {
  if (!sheetData || sheetData.length === 0) {
    alert("No data to download");
    return;
  }

  // 1️⃣ Clean data (null / undefined ko empty string banao)
  const cleanedData = sheetData.map(row =>
    row.map(cell => (cell === null || cell === undefined ? "" : cell))
  );

  // 2️⃣ Create worksheet with proper options
  const worksheet = XLSX.utils.aoa_to_sheet(cleanedData, {
    cellDates: true
  });

  // 3️⃣ Auto column width (important for visibility)
  const colWidths = cleanedData[4]?.map((_, colIndex) => {
    const maxLength = Math.max(
      ...cleanedData.map(row =>
        row[colIndex] ? row[colIndex].toString().length : 10
      )
    );
    return { wch: maxLength + 2 };
  });

  worksheet["!cols"] = colWidths;

  // 4️⃣ Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Final Data");

  // 5️⃣ Download file
  XLSX.writeFile(workbook, "Items having no opening stock and purchased from Period to Period however not issued till Period.xlsx");
};


  return (
    <div className="annexure-wrapper">
<button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h2>Items having no opening stock and purchased from Period to Period however not issued till Period</h2>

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
                      fontWeight: rIndex === 4 ? "600" : "normal", // header row bold
                      backgroundColor: rIndex === 4 ? "#bbf7d0" : "transparent"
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

export default IndustryStoreFinal2;
