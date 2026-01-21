import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/YOUR_GET_SCRIPT_URL/exec?sheet=ABC-C";

const Annexure3FinalC = () => {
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
      .catch(() => alert("Failed to load ABC-C data"));
  }, []);

  const downloadExcel = () => {
    if (!sheetData.length) {
      alert("No data to download");
      return;
    }

    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "ABC-C");
    XLSX.writeFile(wb, "ABC_Analysis_C.xlsx");
  };

  return (
    <div className="annexure-wrapper">
      <h2>ABC Analysis – Annexure C</h2>
      <p>Low Value Items</p>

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
                      backgroundColor: r === 0 ? "#fecaca" : "transparent"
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

export default Annexure3FinalC;
