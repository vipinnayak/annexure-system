import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✅ GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbweP7iOf0ACo-XaA09IvbWFupeNuXhgvyI2oScngHYkjEHajT4AuwLfGutBWfhUrQmUYw/exec";

const StoreAnnexure15 = () => {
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
          annexure: "Annexure-1",
          headers,
          rows: data
        })
      });

      const result = JSON.parse(await response.text());
      if (result.status === "success") {
        alert("✅ Data Processed Successfully");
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
        <button className="back-btn" onClick={() => navigate("/store")}>
          ← Back to Store
        </button>

       <button
  className="view-btn"
  onClick={() => navigate("/store/store-15/final")}
>
  View Final Data
</button>
      </div>

      <h2>Two or more Indent pending for same item and division</h2>
      <p>Purchase Records</p>
<div className="column-info-box">
  <strong>Required Excel Columns (in same order):</strong>
  <ul>
    <li>Div.</li>
    <li>Indent Number</li>
    <li>Indent Date</li>
    <li>Appr Date</li>
    <li>Item Code</li>
    <li>Item Name</li>
    <li>Required Date</li>
    <li>UM</li>
    <li>Net Indent Quantity</li>
    <li>Exe Qty (PO)</li>
    <li>Bal Qty (PO)</li>
    <li>Prov. Rate</li>
  </ul>
  <span className="note-text">
    ⚠ These Column Headers Must Be Present In Raw Data.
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

      {/* SEND BUTTON */}
      {headers.length > 0 && (
        <button
          onClick={sendToGoogleSheet}
          disabled={loading}
          className="send-btn"
        >
          {loading ? "Sending..." : "Process Data"}
        </button>
      )}

      {/* TABLE */}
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

export default StoreAnnexure15;
