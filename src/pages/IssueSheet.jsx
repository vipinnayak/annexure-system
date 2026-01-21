import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/Annexure1.css";

/* ✔ YOUR DEPLOYED GOOGLE SCRIPT URL */
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrKhhf9PO62y-zrC5fF6ThHGNNHm28U4Q_6JRm91rllBdDsdOf1ywLLlYIPSzcZhYN-A/exec";

const TOTAL_FILES = 5;

const IssueReport = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState(
    Array.from({ length: TOTAL_FILES }, () => ({
      headers: [],
      rows: []
    }))
  );
  const [loading, setLoading] = useState(false);

  /* ===== READ EXCEL ===== */
  const readExcel = (file, index) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const workbook = XLSX.read(e.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const data = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        defval: ""
      });

      setFiles((prev) => {
        const updated = [...prev];
        updated[index] = {
          headers: data[0] || [],
          rows: data.slice(1)
        };
        return updated;
      });
    };
    reader.readAsBinaryString(file);
  };

  /* ===== HANDLE FILE UPLOAD ===== */
  const handleFileUpload = (e, index) => {
    if (e.target.files[0]) {
      readExcel(e.target.files[0], index);
    }
  };

  /* ===== SEND TO GOOGLE SHEET ===== */
  const processData = async () => {
  // 🔹 sirf wo files lo jisme data hai
  const validFiles = files.filter(
    (f) => f.headers.length > 0 && f.rows.length > 0
  );

  if (validFiles.length === 0) {
    alert("Please upload at least one Excel file");
    return;
  }

  setLoading(true);
  try {
    const payload = {
      report: "Issue Report (Company Comparison)"
    };

    validFiles.forEach((file, i) => {
      payload[`file${i + 1}`] = {
        sheetName: `Data ${i + 1}`,
        headers: file.headers,
        rows: file.rows
      };
    });

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify(payload)
    });

    const result = JSON.parse(await response.text());

    if (result.status === "success") {
      alert(`✅ Issue Report processed (${validFiles.length} file(s))`);
    } else {
      alert("❌ Script Error: " + result.message);
    }
  } catch (err) {
    alert("❌ Network / Script Error");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="annexure-wrapper">

      {/* ===== TOP BAR ===== */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/store")}>
          ← Back
        </button>

        <button
          className="view-btn"
          onClick={() => navigate("/store/issue-report/downloads")}
        >
          View Final Data
        </button>
      </div>

      <h2>Issue Report</h2>
      <p>Raw Issue / Consumption Data</p>

      {/* ===== FILE UPLOADS + PREVIEWS ===== */}
      {files.map((file, index) => (
        <div key={index}>
          <div className="upload-box">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => handleFileUpload(e, index)}
            />
            <p>Upload Issue File – {index + 1}</p>
          </div>

          {file.headers.length > 0 && (
            <div className="table-wrapper">
              <h4>Preview – Issue File {index + 1}</h4>
              <table>
                <thead>
                  <tr>
                    {file.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {file.rows.map((row, r) => (
                    <tr key={r}>
                      {file.headers.map((_, c) => (
                        <td key={c}>{row[c]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}

      {/* ===== PROCESS BUTTON ===== */}
      <button
        className="send-btn"
        onClick={processData}
        disabled={loading}
      >
        {loading ? "Processing..." : "Process Issue Report"}
      </button>
    </div>
  );
};

export default IssueReport;
