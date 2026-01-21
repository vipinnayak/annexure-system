import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CompanyList.css";

const companies = [
  "Real Ispat & Power Ltd",
  "Agrawal Jain Infra",
  "AJC Steels Pvt Ltd",
  "AJC Power Solutions",
  "AJC Logistics",
  "AJC Mining",
  "AJC Energy",
  "AJC Engineering",
  "AJC Manufacturing",
  "AJC Traders",
  "AJC Projects",
  "AJC Chemicals",
  "AJC Cement",
  "AJC Alloys",
  "AJC Metals",
  "AJC Industries",
  "AJC Power Infra",
  "AJC Resources",
  "AJC Utilities",
  "AJC Renewables",
  "AJC Global",
  "AJC Enterprises",
  "AJC Construction",
  "AJC Services",
  "AJC Exports",
  "AJC Imports",
  "AJC Fabrication",
  "AJC Heavy Engineering",
  "AJC Infrastructure",
  "AJC Ventures"
];

const CompanyList = () => {
  const navigate = useNavigate();

  const handleCompanyClick = (companyName) => {
    // 🔐 future use ke liye company name store kar sakte ho
    localStorage.setItem("selectedCompany", companyName);

    // ✅ HOME PAGE OPEN
    navigate("/home");
  };

  return (
    <div className="company-wrapper">

      <h1>Select Company</h1>
      <p>Please choose a company to continue</p>

      <div className="company-grid">
        {companies.map((company, index) => (
          <div
            key={index}
            className="company-card"
            onClick={() => handleCompanyClick(company)}
          >
            {company}
          </div>
        ))}
      </div>

    </div>
  );
};

export default CompanyList;
