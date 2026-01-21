import { useNavigate } from "react-router-dom";

const IssueReportView = () => {
  const navigate = useNavigate();

  return (
    <div className="store-wrapper">

      <div className="store-card" onClick={() => navigate("/store/issue-report/annexure-1")}>
        <h3>Annexure 1</h3>
        <p>issue Summary</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-report/annexure-2")}>
        <h3>Annexure 2</h3>
        <p>issue Wise Indent</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-report/annexure-3")}>
        <h3>Annexure 3</h3>
        <p>Department Wise</p>
      </div>

      <div className="store-card" onClick={() => navigate("/store/issue-report/annexure-4")}>
        <h3>Annexure 4</h3>
        <p>Final issue Analysis</p>
      </div>

    </div>
  );
};

export default IssueReportView;
