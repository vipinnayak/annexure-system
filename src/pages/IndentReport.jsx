import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✅ GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzsansW2VJ4qJY7V2fmb10j1G-_BQlHfLH_f0rcG0nzhughCS1fu9cmZJiAV9kJHtvX/exec";

const IndentReport = () => {
  const navigate = useNavigate();

  // 🔹 FILE 1
  const [headers1, setHeaders1] = useState([]);
  const [data1, setData1] = useState([]);

  // 🔹 FILE 2
  const [headers2, setHeaders2] = useState([]);
  const [data2, setData2] = useState([]);

  const [loading, setLoading] = useState(false);

  /* ===== READ EXCEL ===== */
  const readExcel = (file, setHeaders, setData) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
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

  /* ===== FILE 1 UPLOAD ===== */
  const handleFile1Upload = (e) => {
    if (e.target.files[0]) {
      readExcel(e.target.files[0], setHeaders1, setData1);
    }
  };

  /* ===== FILE 2 UPLOAD ===== */
  const handleFile2Upload = (e) => {
    if (e.target.files[0]) {
      readExcel(e.target.files[0], setHeaders2, setData2);
    }
  };

  /* ===== SEND BOTH FILES ===== */
  const sendToGoogleSheet = async () => {
    if (!headers1.length || !headers2.length) {
      alert("Please upload both Excel files");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          annexure: "Indent Report",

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

      const result = JSON.parse(await res.text());
      if (result.status === "success") {
        alert("✅ Indent Report (2 files) processed successfully");
      } else {
        alert("❌ " + result.message);
      }
    } catch (err) {
      alert("❌ Network / Script Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="annexure-wrapper">

      {/* TOP BAR */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/store")}>
          ← Back
        </button>

        <button
          className="view-btn"
          onClick={() => navigate("/store/indent-report/downloads")}
        >
          View Final Data
        </button>
      </div>

      <h2>Indent Report</h2>
      <p>Upload Two Raw Excel Files</p>

      {/* FILE 1 */}
      <div className="upload-box">
        <input type="file" accept=".xlsx,.xls" onChange={handleFile1Upload} />
        <p>Upload Indent File – 1</p>
      </div>

      {/* FILE 2 */}
      <div className="upload-box">
        <input type="file" accept=".xlsx,.xls" onChange={handleFile2Upload} />
        <p>Upload Indent File – 2</p>
      </div>

      {/* PROCESS BUTTON */}
      {headers1.length > 0 && headers2.length > 0 && (
        <button
          className="send-btn"
          disabled={loading}
          onClick={sendToGoogleSheet}
        >
          {loading ? "Processing..." : "Process Indent Report"}
        </button>
      )}
    </div>
  );
};

export default IndentReport;
