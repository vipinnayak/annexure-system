import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✅ GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx_16YDqT_pZg5bgc8IzpUN3q7qmq8AEkqWX80eB66-iozkZaSI3Q_sNpX25mPi20fC-w/exec";

const Annexure2 = () => {
  const navigate = useNavigate();

  const [headers1, setHeaders1] = useState([]);
  const [data1, setData1] = useState([]);

  const [headers2, setHeaders2] = useState([]);
  const [data2, setData2] = useState([]);

  const [loading, setLoading] = useState(false);

  /* ===== HANDLE FILE 1 ===== */
  const handleFile1Upload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const sheetData = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        defval: ""
      });

      setHeaders1(sheetData[0] || []);
      setData1(sheetData.slice(1));
    };
    reader.readAsBinaryString(file);
  };

  /* ===== HANDLE FILE 2 ===== */
  const handleFile2Upload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const sheetData = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        defval: ""
      });

      setHeaders2(sheetData[0] || []);
      setData2(sheetData.slice(1));
    };
    reader.readAsBinaryString(file);
  };

  /* ===== SEND BOTH FILES TO GOOGLE SHEET ===== */
  const sendToGoogleSheet = async () => {
    if (
      headers1.length === 0 ||
      headers2.length === 0 ||
      data1.length === 0 ||
      data2.length === 0
    ) {
      alert("Please upload both Excel files");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          annexure: "Annexure-2",
          file1: {
            headers: headers1,
            rows: data1
          },
          file2: {
            headers: headers2,
            rows: data2
          }
        })
      });

      const result = JSON.parse(await response.text());
      if (result.status === "success") {
        alert("✅ Annexure 2 Data Processed Successfully");
      } else {
        alert("❌ Script error: " + result.message);
      }
    } catch {
      alert("❌ Network / Script error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="annexure-wrapper">

      {/* TOP BAR */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/store")}>
          ← Back to Store
        </button>

        <button
          className="view-btn"
          onClick={() => navigate("/store/issue-division/downloads")}
        >
          View Final Data
        </button>
      </div>

      <h2>Annexure 2</h2>
      <p>Sales / Multi Source Records</p>

      {/* COLUMN INFO */}
      <div className="column-info-box">
        <strong>Expected Columns (Both Files):</strong>
        <ul>
          <li>Invoice No</li>
          <li>Date</li>
          <li>Party Name</li>
          <li>Item Name</li>
          <li>Qty</li>
          <li>Taxable Value</li>
          <li>GST</li>
          <li>Total Value</li>
        </ul>
        <span className="note-text">
          ⚠ Both raw files must follow same column structure
        </span>
      </div>

      {/* FILE 1 */}
      <div className="upload-box">
        <strong>Upload Raw File – 1</strong>
        <input type="file" accept=".xlsx,.xls" onChange={handleFile1Upload} />
      </div>

      {/* FILE 2 */}
      <div className="upload-box">
        <strong>Upload Raw File – 2</strong>
        <input type="file" accept=".xlsx,.xls" onChange={handleFile2Upload} />
      </div>

      {/* PROCESS BUTTON */}
      {(headers1.length > 0 && headers2.length > 0) && (
        <button
          onClick={sendToGoogleSheet}
          disabled={loading}
          className="send-btn"
        >
          {loading ? "Processing..." : "Process Annexure 2"}
        </button>
      )}

      {/* PREVIEW TABLE – FILE 1 */}
      {headers1.length > 0 && (
        <>
          <h3>Preview – File 1</h3>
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
        </>
      )}

      {/* PREVIEW TABLE – FILE 2 */}
      {headers2.length > 0 && (
        <>
          <h3>Preview – File 2</h3>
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
        </>
      )}

    </div>
  );
};

export default Annexure2;
