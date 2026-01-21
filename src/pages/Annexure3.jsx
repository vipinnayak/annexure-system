import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✅ GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx7bosgvth7Ev4r5kRdxpHzyxjprRRzfRW978NPjYraHFyZinjLrvo_2IDTUkMN8G70uw/exec";

const Annexure3 = () => {
  const navigate = useNavigate();
  const [headers, setHeaders] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ===== HANDLE EXCEL UPLOAD ===== */
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const binaryStr = evt.target.result;
      const workbook = XLSX.read(binaryStr, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const sheetData = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        defval: ""
      });

      setHeaders(sheetData[0] || []);
      setData(sheetData.slice(1));
    };
    reader.readAsBinaryString(file);
  };

  /* ===== SEND DATA TO GOOGLE SHEET ===== */
  const sendToGoogleSheet = async () => {
    if (headers.length === 0 || data.length === 0) {
      alert("Please upload Excel file first");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          annexure: "Purchase Order A1", // sheet tab name
          headers,
          rows: data
        })
      });

      const result = JSON.parse(await response.text());
      if (result.status === "success") {
        alert("✅ Annexure 3 Data Processed Successfully");
      } else {
        alert("❌ Script error: " + result.message);
      }
    } catch (error) {
      alert("❌ Network / Script error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="annexure-wrapper">

      {/* ===== TOP ACTION BAR ===== */}
      <div className="top-bar">
        {/* LEFT: BACK */}
        <button className="back-btn" onClick={() => navigate("/store")}>
          ← Back to Store
        </button>

        {/* RIGHT: VIEW */}
        <button
  className="view-btn"
  onClick={() => navigate("/store/annexure-3/view")}
>
  View Final Data
</button>
      </div>

      <h2>Generate ABC Analysis</h2>
      <p>Stock Register</p>

      {/* COLUMN INFO */}
      <div className="column-info-box">
        <strong>Required Excel Columns (in same order):</strong>
        <ul>
          <li>Item Code</li>
          <li>Item Name</li>
          <li>Closing Value</li>
        </ul>
        <span className="note-text">
          ⚠ Excel header names must exactly match.
        </span>
      </div>

      {/* FILE UPLOAD */}
      <div className="upload-box">
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
        />
        <p>Upload Excel file (.xls / .xlsx)</p>
      </div>

      {/* PROCESS BUTTON */}
      {headers.length > 0 && (
        <button
          onClick={sendToGoogleSheet}
          disabled={loading}
          className="send-btn"
        >
          {loading ? "Processing..." : "Process Data"}
        </button>
      )}

      {/* PREVIEW TABLE */}
      {headers.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, r) => (
                <tr key={r}>
                  {headers.map((_, c) => (
                    <td key={c}>{row[c]}</td>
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

export default Annexure3;
