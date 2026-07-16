import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✅ GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzlt_JpYtW3VsqjOgGYaSWppcFiBqW-x0ldpJoBvPmMvcx_0Ala6WDzkAMDIMVP0MvzpQ/exec";

const Industry_Store_Purchased2 = () => {
  const navigate = useNavigate();

  /* ===== STATES ===== */
  const [headers1, setHeaders1] = useState([]);
  const [data1, setData1] = useState([]);

  const [headers2, setHeaders2] = useState([]);
  const [data2, setData2] = useState([]);

  const [loading, setLoading] = useState(false);

  /* ===== COMMON EXCEL READER ===== */
  const readExcel = (file, setHeaders, setData) => {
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

  /* ===== FILE UPLOAD HANDLERS ===== */
  const handleFileUpload1 = (e) => {
    const file = e.target.files[0];
    if (file) readExcel(file, setHeaders1, setData1);
  };

  const handleFileUpload2 = (e) => {
    const file = e.target.files[0];
    if (file) readExcel(file, setHeaders2, setData2);
  };

  /* ===== SEND DATA TO GOOGLE SHEET ===== */
  const sendToGoogleSheet = async (annexureName, headers, rows) => {
    if (headers.length === 0 || rows.length === 0) {
      alert("Please upload Excel file first");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ annexure: annexureName, headers, rows })
      });

      const result = JSON.parse(await response.text());
      if (result.status === "success") {
        alert(`✅ ${annexureName} Data Processed Successfully`);
      } else {
        alert("❌ Script Error: " + result.message);
      }
    } catch {
      alert("❌ Network / Script Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="annexure-wrapper">

      {/* ===== TOP BAR ===== */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/ISP")}>
          ← Back to Store and Purchase
        </button>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="send-btn"
            disabled={loading || headers1.length === 0}
            onClick={() =>
              sendToGoogleSheet("Annexure-1", headers1, data1)
            }
          >
            {loading ? "Processing..." : "Process Annexure-1"}
          </button>

          <button
            className="send-btn"
            disabled={loading || headers2.length === 0}
            onClick={() =>
              sendToGoogleSheet("Annexure-2", headers2, data2)
            }
          >
            {loading ? "Processing..." : "Process Annexure-2"}
          </button>

          <button
            className="view-btn"
            onClick={() => navigate("/ISP2-final")}
          >
            View Final Data
          </button>
        </div>
      </div>

      <h2>Loss due to increase in Price from previous purchase from Different supplier</h2>
      {/* <p>Purchase Records</p> */}

      {/* ================= FIRST DATA ================= */}
      <h3>Upload First Excel Data (Annexure-1)</h3>
      <div className="upload-box">
        <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload1} />
        <p>Upload First Excel File</p>
      </div>

      {headers1.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {headers1.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data1.map((row, r) => (
                <tr key={r}>
                  {headers1.map((_, c) => (
                    <td key={c}>{row[c]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ================= SECOND DATA ================= */}
      <h3 style={{ marginTop: "40px" }}>
        Upload Second Excel Data (Annexure-2)
      </h3>
      <div className="upload-box">
        <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload2} />
        <p>Upload Second Excel File</p>
      </div>

      {headers2.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {headers2.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data2.map((row, r) => (
                <tr key={r}>
                  {headers2.map((_, c) => (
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

export default Industry_Store_Purchased2;
