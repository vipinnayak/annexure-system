import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyOuFBKzamvGSwGRd_V-0muDEnhuG1zTEJJABr7Rixv-uu5znC5qHijM_MGYpR5NncCxg/exec";

const Annexure3FinalB = () => {
  const [sheetData, setSheetData] = useState([]);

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
      .catch(() => alert("Failed to load ABC-B data"));
  }, []);

  const downloadExcel = () => {
    if (!sheetData.length) {
      alert("No data to download");
      return;
    }

    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "ABC-B");
    XLSX.writeFile(wb, "ABC_Analysis_B.xlsx");
  };

  return (
    <div className="annexure-wrapper">
      <h2>ABC Analysis – Annexure B</h2>
      <p>Medium Value Items</p>

      <button className="send-btn" onClick={downloadExcel}>
        Download Excel
      </button>

      <div className="table-wrapper">
        <table>
          <tbody>
            {sheetData.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    style={{
                      fontWeight: r === 0 ? "600" : "normal",
                      backgroundColor: r === 0 ? "#bfdbfe" : "transparent"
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

export default Annexure3FinalB;
